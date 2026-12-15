import { createContext, useCallback, useContext, useRef, useState } from 'react'

const ToastContext = createContext(() => {})

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const toast = useCallback((message, type = 'success') => {
    const id = ++idRef.current
    setToasts((prev) => [...prev, { id, message, type, shown: false }])
    // Let the element mount hidden, then animate in.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, shown: true } : t)))
      })
    })
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, shown: false } : t)))
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 300)
    }, 2200)
  }, [])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`fixed left-1/2 top-28 md:top-20 z-[60] -translate-x-1/2 flex items-center gap-2 rounded-xl bg-slate-900/90 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 ${
            t.shown ? 'opacity-100' : 'opacity-0 -translate-y-2'
          }`}
        >
          <i className={`fa-solid ${t.type === 'error' ? 'fa-circle-exclamation text-red-400' : 'fa-circle-check text-brand'}`}></i>
          <span>{t.message}</span>
        </div>
      ))}
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
