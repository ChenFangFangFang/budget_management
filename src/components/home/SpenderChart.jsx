import { useMemo } from 'react'
import ChartCanvas from '../charts/ChartCanvas'
import { SPENDERS, THEME } from '../../lib/constants'
import { compact, money, sum, sumBy } from '../../lib/format'

export default function SpenderChart({ monthExpenses }) {
  const total = useMemo(() => sum(monthExpenses), [monthExpenses])
  const empty = total === 0
  const bySpender = useMemo(() => sumBy(monthExpenses, 'spender'), [monthExpenses])

  const config = useMemo(
    () => ({
      type: 'bar',
      data: {
        labels: SPENDERS.map((s) => s.id),
        datasets: [
          {
            data: SPENDERS.map((s) => bySpender[s.id] || 0),
            backgroundColor: SPENDERS.map((s) => s.color),
            borderRadius: 8,
            barThickness: 26,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (c) => money(c.parsed.x) } },
        },
        scales: {
          x: {
            grid: { color: THEME.neutral[100] },
            border: { display: false },
            ticks: { callback: (v) => compact(v) },
          },
          y: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: THEME.neutral[700], font: { weight: '600' } },
          },
        },
      },
    }),
    [bySpender],
  )

  return (
    <section aria-labelledby="spender-title" className="rounded-3xl bg-white p-5 shadow-sm md:p-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 id="spender-title" className="font-semibold text-slate-900">
            By spender
          </h2>
          <p className="text-xs text-slate-400">This month · all tags</p>
        </div>
        <span className="text-sm font-semibold text-slate-900">{money(total)}</span>
      </div>
      <div className="relative mt-4 h-28">
        <ChartCanvas config={config} className={empty ? 'invisible' : ''} ariaLabel="Spending by spender this month" />
        <p className={`absolute inset-0 place-items-center text-sm text-slate-400 ${empty ? 'grid' : 'hidden'}`}>
          No expenses this month yet
        </p>
      </div>
      <div className="mt-4 space-y-3">
        {SPENDERS.map((s) => {
          const v = bySpender[s.id] || 0
          const p = total ? (v / total) * 100 : 0
          return (
            <div key={s.id} className="flex items-center gap-3">
              <img src={s.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-900">{s.id}</span>
                  <span className="font-semibold text-slate-900">{money(v)}</span>
                </div>
                <p className="text-xs text-slate-400">{p.toFixed(1)}% of household spending</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
