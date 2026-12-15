import { useMemo, useState } from 'react'
import { useData } from '../context/DataContext'
import YearTotalCard from '../components/statistics/YearTotalCard'
import TagCards from '../components/statistics/TagCards'
import MonthlyTrendCard from '../components/statistics/MonthlyTrendCard'

export default function StatisticsPage() {
  const { expenses, monthlyBudget } = useData()
  const thisYear = useMemo(() => new Date().getFullYear(), [])
  const [year, setYear] = useState(thisYear)

  const yearList = useMemo(
    () => expenses.filter((e) => e.expense_date >= `${year}-01-01` && e.expense_date <= `${year}-12-31`),
    [expenses, year],
  )

  return (
    <main className="mx-auto max-w-6xl space-y-4 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-28 md:space-y-6 md:px-8 md:pt-8 md:pb-12">
      <div className="flex items-center justify-between">
        <h2 className="hidden text-2xl font-bold text-slate-900 md:block">Yearly statistics</h2>
        <div
          className="mx-auto flex items-center gap-1 rounded-full bg-white p-1 shadow-sm md:mx-0"
          role="group"
          aria-label="Select year"
        >
          <button
            type="button"
            onClick={() => setYear((y) => y - 1)}
            className="grid h-8 w-8 place-items-center rounded-full text-slate-500 hover:bg-slate-100"
            aria-label="Previous year"
          >
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </button>
          <span className="w-16 text-center font-semibold text-slate-900" aria-live="polite">
            {year}
          </span>
          <button
            type="button"
            onClick={() => {
              if (year < thisYear) setYear((y) => y + 1)
            }}
            disabled={year >= thisYear}
            className="grid h-8 w-8 place-items-center rounded-full text-slate-500 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Next year"
          >
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>
      </div>

      <YearTotalCard year={year} thisYear={thisYear} list={yearList} />
      <TagCards list={yearList} />
      <MonthlyTrendCard year={year} thisYear={thisYear} list={yearList} budget={monthlyBudget} />
    </main>
  )
}
