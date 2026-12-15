import { useMemo } from 'react'
import ChartCanvas from '../charts/ChartCanvas'
import { THEME, scenarioOf } from '../../lib/constants'
import { esc, money, sum, sumBy } from '../../lib/format'

export default function ScenarioChart({ monthExpenses }) {
  const total = useMemo(() => sum(monthExpenses), [monthExpenses])
  const empty = total === 0
  const byScenario = useMemo(
    () => Object.entries(sumBy(monthExpenses, 'scenario')).sort((a, b) => b[1] - a[1]),
    [monthExpenses],
  )

  const config = useMemo(
    () => ({
      type: 'doughnut',
      data: {
        labels: byScenario.map(([id]) => scenarioOf(id).name),
        datasets: [
          {
            data: empty ? [1] : byScenario.map(([, v]) => v),
            backgroundColor: empty ? [THEME.neutral[100]] : byScenario.map(([id]) => scenarioOf(id).color),
            borderWidth: 0,
            hoverOffset: 6,
          },
        ],
      },
      options: {
        cutout: '72%',
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: !empty, callbacks: { label: (c) => ` ${money(c.parsed)}` } },
        },
      },
    }),
    [byScenario, empty],
  )

  return (
    <section aria-labelledby="scenario-title" className="rounded-3xl bg-white p-5 shadow-sm md:p-6">
      <h2 id="scenario-title" className="font-semibold text-slate-900">
        By scenario
      </h2>
      <p className="text-xs text-slate-400">This month · all tags</p>
      <div className="relative mx-auto mt-4 h-44 w-44">
        <ChartCanvas config={config} ariaLabel="Spending by scenario this month" />
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-[11px] text-slate-400">Total</p>
            <p className="text-sm font-bold text-slate-900">{money(total)}</p>
          </div>
        </div>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        {empty ? (
          <li className="col-span-2 text-center text-slate-400">No expenses this month yet</li>
        ) : (
          byScenario.slice(0, 6).map(([id, v]) => {
            const s = scenarioOf(id)
            return (
              <li key={id} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.color }}></span>
                <span className="truncate text-slate-600">{esc(s.name)}</span>
                <span className="ml-auto font-medium text-slate-900">{((v / total) * 100).toFixed(0)}%</span>
              </li>
            )
          })
        )}
      </ul>
    </section>
  )
}
