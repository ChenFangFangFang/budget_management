import { useState } from 'react'
import { SCENARIOS, SPENDERS, TAGS, tagOf } from '../../lib/constants'
import { money, monthLabel, monthRange, parseISO, toISO } from '../../lib/format'
import { useData } from '../../context/DataContext'
import { useToast } from '../../context/ToastContext'

const initialForm = () => ({
  amount: '',
  tag: TAGS[0].id,
  spender: SPENDERS[0].id,
  scenario: TAGS[0].defaultScenario,
  date: toISO(new Date()),
  comment: '',
})

export default function AddExpenseForm() {
  const { addExpense } = useData()
  const toast = useToast()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({ amount: false, date: false })
  const [submitting, setSubmitting] = useState(false)

  const setField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))

  const handleAmountChange = (e) => {
    let value = e.target.value.replace(/,/g, '.').replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1')
    if (value.startsWith('.')) value = `0${value}`
    setField('amount', value)
    setErrors((prev) => ({ ...prev, amount: false }))
  }

  const handleTagChange = (id) => {
    setForm((prev) => ({ ...prev, tag: id, scenario: tagOf(id).defaultScenario || prev.scenario }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const amount = Math.round(parseFloat(form.amount) * 100) / 100
    const validAmount = amount > 0 && amount <= 1_000_000
    setErrors({ amount: !validAmount, date: !form.date })
    if (!validAmount || !form.date) return

    setSubmitting(true)
    try {
      await addExpense({
        amount,
        tag: form.tag,
        spender: form.spender,
        scenario: form.scenario,
        expense_date: form.date,
        comment: form.comment.trim(),
      })
      const { start, end } = monthRange()
      toast(
        form.date >= start && form.date <= end
          ? `Saved ${money(amount)}`
          : `Saved ${money(amount)} to ${monthLabel(parseISO(form.date))}`,
      )
      setForm((prev) => ({ ...prev, amount: '', comment: '' }))
    } catch (err) {
      console.error('Error saving expense:', err)
      toast('Failed to save expense. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section aria-labelledby="add-title" className="rounded-3xl bg-white p-5 shadow-sm md:p-6 lg:row-span-2">
      <h2 id="add-title" className="flex items-center gap-2.5 font-semibold text-slate-900">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-light text-brand">
          <i className="fa-solid fa-plus"></i>
        </span>
        Add expense
      </h2>

      <form className="mt-5 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="f-amount" className="text-xs font-medium text-slate-500">
            Amount
          </label>
          <div className="mt-1 flex items-center border-b-2 border-slate-200 transition focus-within:border-brand">
            <span className="text-2xl font-semibold text-slate-400">€</span>
            <input
              id="f-amount"
              name="amount"
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              value={form.amount}
              onChange={handleAmountChange}
              required
              className="w-full bg-transparent px-2 py-2 text-3xl font-bold text-slate-900 outline-none placeholder:text-slate-300"
            />
          </div>
          <p className={`mt-1 text-xs text-red-500 ${errors.amount ? '' : 'hidden'}`}>
            Please enter an amount greater than 0.
          </p>
        </div>

        <fieldset>
          <legend className="text-xs font-medium text-slate-500">Tag</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {TAGS.map((t) => (
              <label key={t.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="tag"
                  value={t.id}
                  checked={form.tag === t.id}
                  onChange={() => handleTagChange(t.id)}
                  className="peer sr-only"
                />
                <span className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-600 transition peer-checked:border-brand peer-checked:bg-brand-light peer-checked:font-medium peer-checked:text-brand-dark peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40">
                  <i className={`fa-solid ${t.icon} w-4 text-center`}></i>
                  {t.name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs font-medium text-slate-500">Spender</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {SPENDERS.map((s) => (
              <label key={s.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="spender"
                  value={s.id}
                  checked={form.spender === s.id}
                  onChange={() => setField('spender', s.id)}
                  className="peer sr-only"
                />
                <span className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 transition peer-checked:border-brand peer-checked:bg-brand-light peer-checked:font-medium peer-checked:text-brand-dark peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40">
                  <img src={s.avatar} alt="" className="h-7 w-7 rounded-full object-cover" />
                  {s.id}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="f-scenario" className="text-xs font-medium text-slate-500">
              Scenario
            </label>
            <div className="relative mt-2">
              <select
                id="f-scenario"
                name="scenario"
                value={form.scenario}
                onChange={(e) => setField('scenario', e.target.value)}
                className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-3 pr-9 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              >
                {SCENARIOS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <i className="fa-solid fa-chevron-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400"></i>
            </div>
          </div>
          <div>
            <label htmlFor="f-date" className="text-xs font-medium text-slate-500">
              Date
            </label>
            <input
              id="f-date"
              name="date"
              type="date"
              value={form.date}
              onChange={(e) => {
                setField('date', e.target.value)
                setErrors((prev) => ({ ...prev, date: false }))
              }}
              required
              className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>
        </div>
        <p className={`-mt-3 text-xs text-red-500 ${errors.date ? '' : 'hidden'}`}>Please choose a date.</p>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="f-comment" className="text-xs font-medium text-slate-500">
              Comment <span className="text-slate-300">(optional)</span>
            </label>
            <span className="text-[11px] text-slate-300">{form.comment.length}/100</span>
          </div>
          <textarea
            id="f-comment"
            name="comment"
            rows={2}
            maxLength={100}
            placeholder="e.g. Weekly groceries"
            value={form.comment}
            onChange={(e) => setField('comment', e.target.value)}
            className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white shadow-sm shadow-brand/20 transition hover:bg-brand-dark active:scale-[.99] disabled:opacity-60"
        >
          <i className="fa-solid fa-check"></i>
          Save expense
        </button>
      </form>
    </section>
  )
}
