import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const ConfirmContext = createContext(() => Promise.resolve(false))

export function ConfirmProvider({ children }) {
  const [request, setRequest] = useState(null)
  const resolverRef = useRef(null)
  const okRef = useRef(null)

  const confirm = useCallback(
    (options) =>
      new Promise((resolve) => {
        resolverRef.current = resolve
        setRequest({ confirmText: 'Confirm', cancelText: 'Cancel', danger: false, ...options })
      }),
    [],
  )

  const close = useCallback((value) => {
    setRequest(null)
    resolverRef.current?.(value)
    resolverRef.current = null
  }, [])

  useEffect(() => {
    if (!request) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') close(false)
    }
    document.addEventListener('keydown', onKey)
    okRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [request, close])

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {request && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40"
          onClick={(e) => {
            if (e.target === e.currentTarget) close(false)
          }}
        >
          <div
            className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cd-title"
          >
            <div className="p-6 text-center">
              <div
                className={`mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full text-lg ${
                  request.danger ? 'bg-red-50 text-red-500' : 'bg-brand-light text-brand'
                }`}
              >
                <i className={`fa-solid ${request.danger ? 'fa-trash-can' : 'fa-circle-question'}`}></i>
              </div>
              <h3 id="cd-title" className="font-semibold text-slate-900">
                {request.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-500" dangerouslySetInnerHTML={{ __html: request.message || '' }} />
            </div>
            <div className="grid grid-cols-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => close(false)}
                className="h-12 font-medium text-slate-600 hover:bg-slate-50"
              >
                {request.cancelText}
              </button>
              <button
                ref={okRef}
                type="button"
                onClick={() => close(true)}
                className={`h-12 border-l border-slate-100 font-semibold hover:bg-slate-50 ${
                  request.danger ? 'text-red-500' : 'text-brand'
                }`}
              >
                {request.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  )
}

export const useConfirm = () => useContext(ConfirmContext)
