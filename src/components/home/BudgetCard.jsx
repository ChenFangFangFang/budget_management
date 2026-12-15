import { useEffect, useMemo, useRef, useState } from 'react'
import { BUDGET_PRESETS, THEME } from '../../lib/constants'
import { money, monthLabel, sum } from '../../lib/format'
import { useToast } from '../../context/ToastContext'

export default function BudgetCard({ monthExpenses, monthlyBudget, updateBudget }) {
  const now = useMemo(() => new Date(), [])
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const inputRef = useRef(null)

  const budget = monthlyBudget
  const spent = useMemo(() => sum(monthExpenses.filter((e) => e.tag === 'Daily Living')), [monthExpenses])
  const remaining = budget - spent
  const pct = budget > 0 ? (spent / budget) * 100 : 0
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
  const daysLeft = lastDay - now.getDate() + 1
  const status = pct >= 100 ? 'Over budget' : pct >= 80 ? 'Watch out' : 'On track'
  const barColor = pct >= 100 ? 'bg-red-300' : pct >= 80 ? 'bg-amber-300' : 'bg-white'

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    inputRef.current?.focus()
    inputRef.current?.select()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const openModal = () => {
    setValue(String(budget))
    setError(false)
    setOpen(true)
  }

  const handleValueChange = (e) => {
    let next = e.target.value.replace(/,/g, '.').replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')
    if (next.startsWith('.')) next = `0${next}`
    setValue(next)
    setError(false)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    const next = Math.round(parseFloat(value) * 100) / 100
    if (!(next >= 1 && next <= 1_000_000)) {
      setError(true)
      return
    }
    try {
      await updateBudget(next)
      setOpen(false)
      toast(`Budget set to ${money(next)}`)
    } catch (err) {
      console.error('Error updating budget:', err)
      toast('Failed to update budget', 'error')
    }
  }

  return (
    <>
      <section
        aria-labelledby="budget-title"
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-5 text-white shadow-lg shadow-brand/20 md:p-7 lg:col-span-2"
      >
        <img
          src={THEME.imageUrl(1200)}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-soft-light"
        />
        <div className="relative">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p id="budget-title" className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-white/90">
                <i className="fa-regular fa-calendar"></i>
                <span>{monthLabel(now)}</span>
              </p>
              <p className="mt-0.5 text-xs text-white/70">Daily Living budget</p>
              <p className="mt-4 text-xs text-white/70">{remaining >= 0 ? 'Remaining' : 'Over budget by'}</p>
              <p className="text-4xl font-semibold tracking-tight md:text-5xl">{money(Math.abs(remaining))}</p>
            </div>
            <button
              type="button"
              onClick={openModal}
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-3.5 text-sm font-medium transition hover:bg-white/30"
            >
              <i className="fa-solid fa-pen text-xs"></i>Edit budget
            </button>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="flex items-center gap-2">
                <span className="text-sm font-semibold">{pct.toFixed(0)}% used</span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-medium">{status}</span>
              </span>
              <span className="text-white/80">Budget {money(budget)}</span>
            </div>
            <div
              className="h-2.5 overflow-hidden rounded-full bg-white/25"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={Math.min(100, Math.round(pct))}
            >
              <div
                className={`h-full rounded-full transition-all duration-700 ${barColor}`}
                style={{ width: `${Math.min(pct, 100)}%` }}
              ></div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-3 divide-x divide-white/20 rounded-2xl bg-white/10 py-3 text-center">
            <div>
              <dt className="text-[11px] text-white/70">Spent</dt>
              <dd className="mt-0.5 font-semibold">{money(spent)}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-white/70">Days left</dt>
              <dd className="mt-0.5 font-semibold">
                {daysLeft} day{daysLeft > 1 ? 's' : ''}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-white/70">Per day</dt>
              <dd className="mt-0.5 font-semibold">{money(Math.max(remaining, 0) / daysLeft)}</dd>
            </div>
          </dl>
        </div>
      </section>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 md:items-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="budget-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <form
            onSubmit={handleSave}
            className="w-full rounded-t-3xl bg-white p-6 pb-10 shadow-xl md:max-w-md md:rounded-3xl md:pb-6"
            noValidate
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200 md:hidden"></div>
            <h3 id="budget-modal-title" className="text-lg font-semibold text-slate-900">
              Monthly budget
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Applies to <b className="font-medium text-slate-700">Daily Living</b> expenses each calendar month.
            </p>
            <div className="mt-5 flex items-center border-b-2 border-slate-200 focus-within:border-brand">
              <span className="text-2xl font-semibold text-slate-400">€</span>
              <input
                ref={inputRef}
                type="text"
                inputMode="decimal"
                value={value}
                onChange={handleValueChange}
                className="w-full bg-transparent px-2 py-2 text-3xl font-bold outline-none"
                aria-label="Monthly budget amount"
              />
            </div>
            <p className={`mt-1 text-xs text-red-500 ${error ? '' : 'hidden'}`}>
              Enter a budget between €1 and €1,000,000.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {BUDGET_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setValue(String(preset))
                    setError(false)
                  }}
                  className="h-8 rounded-full bg-slate-100 px-3 text-sm text-slate-600 hover:bg-brand-light hover:text-brand-dark"
                >
                  {money(preset).replace('.00', '')}
                </button>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-11 rounded-xl bg-slate-100 font-medium text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button type="submit" className="h-11 rounded-xl bg-brand font-semibold text-white hover:bg-brand-dark">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
