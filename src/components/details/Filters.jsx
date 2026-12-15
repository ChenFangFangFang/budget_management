import { TAGS } from '../../lib/constants'

const inputClass =
  'mt-2 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

export default function Filters({ tag, from, to, presets, onTagChange, onDateChange, onPreset }) {
  const chip = (active) =>
    `flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition ${
      active ? 'bg-brand text-white shadow-sm shadow-brand/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
    }`

  return (
    <section aria-label="Filters" className="space-y-4 rounded-3xl bg-white p-4 shadow-sm md:p-5">
      <div>
        <p className="mb-2 text-xs font-medium text-slate-500">Tag</p>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by tag">
          {[{ id: 'all', name: 'All', icon: 'fa-layer-group' }, ...TAGS].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onTagChange(t.id)}
              aria-pressed={tag === t.id}
              className={chip(tag === t.id)}
            >
              <i className={`fa-solid ${t.icon} text-xs`}></i>
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          <label className="block">
            <span className="text-xs font-medium text-slate-500">From</span>
            <input
              type="date"
              value={from}
              onChange={(e) => onDateChange({ from: e.target.value, to })}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-slate-500">To</span>
            <input
              type="date"
              value={to}
              onChange={(e) => onDateChange({ from, to: e.target.value })}
              className={inputClass}
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Quick date ranges">
          {presets.map((p) => {
            const r = p.range()
            const active = r.start === from && r.end === to
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onPreset(p)}
                aria-pressed={active}
                className={`h-9 rounded-full px-3 text-xs font-medium transition ${
                  active
                    ? 'bg-brand-light text-brand-dark ring-1 ring-brand/40'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
