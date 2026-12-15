import { useMemo } from 'react'
import { TAGS } from '../../lib/constants'
import { money, sum, sumBy } from '../../lib/format'

export default function TagCards({ list }) {
  const total = useMemo(() => sum(list), [list])
  const byTag = useMemo(() => sumBy(list, 'tag'), [list])

  return (
    <section aria-label="Breakdown by tag" className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
      {TAGS.map((t) => {
        const v = byTag[t.id] || 0
        const p = total ? (v / total) * 100 : 0
        return (
          <article key={t.id} className="rounded-3xl bg-white p-4 shadow-sm md:p-5">
            <div className="flex items-center justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-2xl ${t.soft}`}>
                <i className={`fa-solid ${t.icon}`}></i>
              </span>
              <span className="text-xs font-medium text-slate-400">{p.toFixed(1)}%</span>
            </div>
            <h3 className="mt-4 text-sm text-slate-500">{t.name}</h3>
            <p className="mt-0.5 text-lg font-bold text-slate-900 md:text-xl">{money(v)}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className={`${t.bar} h-full rounded-full`} style={{ width: `${p}%` }}></div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
