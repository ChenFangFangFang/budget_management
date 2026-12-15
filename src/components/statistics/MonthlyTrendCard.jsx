import { useMemo } from 'react'
import ChartCanvas from '../charts/ChartCanvas'
import { MONTHS, MONTHS_LONG, THEME } from '../../lib/constants'
import { compact, money } from '../../lib/format'

export default function MonthlyTrendCard({ year, thisYear, list, budget }) {
  const now = useMemo(() => new Date(), [])

  // Monthly Daily Living trend; months that haven't happened yet are null so they render as gaps.
  const monthly = useMemo(() => {
    const base = MONTHS.map((_, i) => (year === thisYear && i > now.getMonth() ? null : 0))
    list
      .filter((e) => e.tag === 'Daily Living')
      .forEach((e) => {
        const i = Number(String(e.expense_date).slice(5, 7)) - 1
        if (base[i] !== null) base[i] = Math.round((base[i] + parseFloat(e.amount || 0)) * 100) / 100
      })
    return base
  }, [list, year, thisYear, now])

  const config = useMemo(
    () => ({
      type: 'bar',
      data: {
        labels: MONTHS,
        datasets: [
          {
            type: 'bar',
            label: 'Daily Living',
            data: monthly,
            backgroundColor: monthly.map((v) => (v !== null && v > budget ? THEME.danger : THEME.brand.DEFAULT)),
            borderRadius: 8,
            maxBarThickness: 36,
            order: 2,
          },
          {
            type: 'line',
            label: 'Budget',
            data: MONTHS.map(() => budget),
            borderColor: THEME.neutral[400],
            borderDash: [6, 6],
            borderWidth: 1.5,
            pointRadius: 0,
            order: 1,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => `${MONTHS_LONG[items[0].dataIndex]} ${year}`,
              label: (c) => ` ${c.dataset.label}: ${c.parsed.y === null || c.parsed.y === undefined ? '—' : money(c.parsed.y)}`,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, border: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: THEME.neutral[100] },
            border: { display: false },
            ticks: { callback: (v) => compact(v) },
          },
        },
      },
    }),
    [monthly, budget, year],
  )

  const insights = useMemo(() => {
    const tracked = monthly.map((v, i) => [i, v]).filter(([, v]) => v !== null)
    const withSpend = tracked.filter(([, v]) => v > 0)
    const high = withSpend.length ? withSpend.reduce((a, b) => (b[1] > a[1] ? b : a)) : null
    const low = withSpend.length ? withSpend.reduce((a, b) => (b[1] < a[1] ? b : a)) : null
    const avg = tracked.length ? tracked.reduce((t, [, v]) => t + v, 0) / tracked.length : 0
    const over = tracked.filter(([, v]) => v > budget).length
    return { high, low, avg, over, trackedCount: tracked.length }
  }, [monthly, budget])

  const insight = (label, value, sub, icon, tone) => (
    <div className="flex items-center gap-3">
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${tone}`}>
        <i className={`fa-solid ${icon} text-sm`}></i>
      </span>
      <div className="min-w-0">
        <dt className="text-[11px] text-slate-400">{label}</dt>
        <dd className="truncate text-sm font-semibold text-slate-900">
          {value} <span className="font-normal text-slate-400">{sub}</span>
        </dd>
      </div>
    </div>
  )

  return (
    <section aria-labelledby="trend-title" className="rounded-3xl bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="trend-title" className="font-semibold text-slate-900">
            Monthly trend
          </h2>
          <p className="text-xs text-slate-400">Daily Living only · dashed line is the current monthly budget</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-brand"></span>Within budget
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-red-400"></span>Over budget
          </span>
        </div>
      </div>
      <div className="relative mt-5 h-64 md:h-80">
        <ChartCanvas config={config} ariaLabel="Monthly Daily Living spending" />
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 md:grid-cols-4">
        {insight(
          'Highest month',
          insights.high ? money(insights.high[1]) : '—',
          insights.high ? MONTHS[insights.high[0]] : '',
          'fa-arrow-trend-up',
          'bg-red-50 text-red-500',
        )}
        {insight(
          'Lowest month',
          insights.low ? money(insights.low[1]) : '—',
          insights.low ? MONTHS[insights.low[0]] : '',
          'fa-arrow-trend-down',
          'bg-brand-light text-brand',
        )}
        {insight('Average', money(insights.avg), '/ month', 'fa-scale-balanced', 'bg-tag-travel/10 text-tag-travel')}
        {insight(
          'Over budget',
          `${insights.over}`,
          `of ${insights.trackedCount} months`,
          'fa-triangle-exclamation',
          'bg-amber-50 text-amber-500',
        )}
      </dl>
    </section>
  )
}
