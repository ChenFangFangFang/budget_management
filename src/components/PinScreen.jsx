import { useRef, useState } from 'react'

const PIN_LENGTH = 4

const pinFieldClass =
  'h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-center text-lg font-semibold tracking-[0.4em] text-slate-900 placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-300 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

export default function PinScreen({ verifyPin, changePin, onAuthenticate }) {
  const inputRef = useRef(null)
  const [inputPin, setInputPin] = useState('')
  const [pinError, setPinError] = useState('')
  const [changeNotice, setChangeNotice] = useState(null)
  const [isChangingPin, setIsChangingPin] = useState(false)
  const [newPin, setNewPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')

  const handlePinChange = (e) => {
    setInputPin(e.target.value.replace(/\D/g, '').slice(0, PIN_LENGTH))
    if (pinError) setPinError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputPin.length !== PIN_LENGTH) return
    if (verifyPin(inputPin)) {
      setPinError('')
      setInputPin('')
      onAuthenticate?.()
      return
    }
    setPinError('Incorrect PIN. Please try again.')
    setInputPin('')
    inputRef.current?.focus()
  }

  const toggleChangePin = () => {
    setIsChangingPin((v) => !v)
    setNewPin('')
    setConfirmPin('')
    setChangeNotice(null)
  }

  const handleNewPinChange = (setter) => (e) => {
    setter(e.target.value.replace(/\D/g, '').slice(0, PIN_LENGTH))
    if (changeNotice) setChangeNotice(null)
  }

  const handleChangePin = (e) => {
    e.preventDefault()
    if (newPin.length !== PIN_LENGTH) {
      setChangeNotice({ type: 'error', text: 'The new PIN must be 4 digits.' })
      return
    }
    if (newPin !== confirmPin) {
      setChangeNotice({ type: 'error', text: 'The two PINs do not match.' })
      return
    }
    changePin(newPin)
    setIsChangingPin(false)
    setNewPin('')
    setConfirmPin('')
    setChangeNotice({ type: 'success', text: 'PIN changed successfully.' })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6 font-sans text-slate-800 antialiased">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-sm md:p-7">
        <div className="text-center">
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-brand text-lg text-white shadow-md shadow-brand/20">
            <i className="fa-solid fa-wallet"></i>
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-900">Family Ledger</h1>
          <p className="mt-1 text-sm text-slate-500">Enter your 4-digit PIN to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6" noValidate>
          <div className="relative" onClick={() => inputRef.current?.focus()}>
            <label htmlFor="pin-input" className="sr-only">
              PIN
            </label>
            <input
              id="pin-input"
              ref={inputRef}
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              maxLength={PIN_LENGTH}
              value={inputPin}
              onChange={handlePinChange}
              className="absolute inset-0 z-10 h-full w-full opacity-0"
              autoFocus
            />
            <div className="grid grid-cols-4 gap-3" aria-hidden="true">
              {Array.from({ length: PIN_LENGTH }, (_, i) => {
                const filled = i < inputPin.length
                const active = i === inputPin.length
                return (
                  <span
                    key={i}
                    className={`flex h-14 items-center justify-center rounded-xl border text-2xl font-semibold transition ${
                      filled
                        ? 'border-brand bg-brand-light text-brand-dark'
                        : active
                          ? 'border-brand bg-white text-slate-900 ring-2 ring-brand/30'
                          : 'border-slate-200 bg-slate-50 text-slate-300'
                    }`}
                  >
                    {filled ? '•' : ''}
                  </span>
                )
              })}
            </div>
          </div>

          {pinError && (
            <p role="alert" className="mt-3 text-center text-sm text-red-500">
              {pinError}
            </p>
          )}

          <button
            type="submit"
            disabled={inputPin.length !== PIN_LENGTH}
            className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white shadow-sm shadow-brand/20 transition hover:bg-brand-dark active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <i className="fa-solid fa-unlock"></i>
            Unlock
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={toggleChangePin}
            className="w-full text-center text-sm font-medium text-brand-dark hover:underline"
          >
            {isChangingPin ? 'Cancel' : 'Change PIN'}
          </button>

          {changeNotice?.type === 'success' && !isChangingPin && (
            <p role="status" className="mt-3 text-center text-sm text-brand-dark">
              {changeNotice.text}
            </p>
          )}
        </div>

        {isChangingPin && (
          <form onSubmit={handleChangePin} className="mt-4 space-y-3" noValidate>
            <label className="block">
              <span className="text-xs font-medium text-slate-500">New PIN</span>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                maxLength={PIN_LENGTH}
                value={newPin}
                onChange={handleNewPinChange(setNewPin)}
                placeholder="4 digits"
                className={`mt-2 ${pinFieldClass}`}
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-500">Confirm new PIN</span>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                maxLength={PIN_LENGTH}
                value={confirmPin}
                onChange={handleNewPinChange(setConfirmPin)}
                placeholder="4 digits"
                className={`mt-2 ${pinFieldClass}`}
              />
            </label>
            {changeNotice?.type === 'error' && (
              <p role="alert" className="text-center text-sm text-red-500">
                {changeNotice.text}
              </p>
            )}
            <button
              type="submit"
              disabled={newPin.length !== PIN_LENGTH || confirmPin.length !== PIN_LENGTH}
              className="flex h-11 w-full items-center justify-center rounded-xl bg-brand font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save new PIN
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
