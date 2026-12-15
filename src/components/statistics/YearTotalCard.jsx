import { useMemo } from 'react'
import { MONTHS, TAGS, THEME } from '../../lib/constants'
import { money, sum, sumBy } from '../../lib/format'

export default function YearTotalCard({ year, thisYear, list }) {
  const now = useMemo(() => new Date(), [])
  const total = useMemo(() => sum(list), [list])
  const byTag = useMemo(() => sumBy(list, 'tag'), [list])
  const monthsElapsed = year < thisYear ? 12 : year === thisYear ? now.getMonth() + 1 : 0
  const caption =
    year === thisYear ? `Total spent in ${year} (Jan – ${MONTHS[now.getMonth()]})` : `Total spent in ${year}`

  return (
    <section
      aria-labelledby="total-title"
      className="relative overflow-hidden rounded-3xl bg-slate-900 p-5 text-white shadow-lg md:p-7"
    >
      <img
        src={THEME.imageUrl(1400)}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
      <div className="relative grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p id="total-title" className="text-sm text-white/70">
            <i className="fa-solid fa-chart-line mr-1.5 text-brand"></i>
            <span>{caption}</span>
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">{money(total)}</p>
        </div>
        <dl className="grid grid-cols-2 gap-6 text-sm md:text-right">
          <div>
            <dt className="text-[11px] text-white/60">Monthly avg.</dt>
            <dd className="mt-0.5 font-semibold">{money(monthsElapsed ? total / monthsElapsed : 0)}</dd>
          </div>
          <div>
            <dt className="text-[11px] text-white/60">Records</dt>
            <dd className="mt-0.5 font-semibold">{list.length.toLocaleString('en-US')}</dd>
          </div>
        </dl>
      </div>
      <div className="relative mt-6 flex h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        {total
          ? TAGS.map((t) => (
              <span
                key={t.id}
                className={`${t.bar} h-full`}
                style={{ width: `${((byTag[t.id] || 0) / total) * 100}%` }}
              ></span>
            ))
          : null}
      </div>
    </section>
  )
}
