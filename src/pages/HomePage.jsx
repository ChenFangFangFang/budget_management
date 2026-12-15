import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { monthRange } from '../lib/format'
import BudgetCard from '../components/home/BudgetCard'
import AddExpenseForm from '../components/home/AddExpenseForm'
import SpenderChart from '../components/home/SpenderChart'
import ScenarioChart from '../components/home/ScenarioChart'

export default function HomePage() {
  const { expenses, monthlyBudget, updateBudget } = useData()

  const today = useMemo(() => new Date(), [])
  const hour = today.getHours()
  const greeting = `${hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'}, Wang & Chen`
  const todayLabel = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const monthExpenses = useMemo(() => {
    const { start, end } = monthRange(today)
    return expenses.filter((e) => e.expense_date >= start && e.expense_date <= end)
  }, [expenses, today])

  return (
    <main className="mx-auto max-w-6xl px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-28 md:px-8 md:pt-8 md:pb-12">
      <div className="mb-6 hidden items-end justify-between md:flex">
        <div>
          <p className="text-sm text-slate-500">{todayLabel}</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">{greeting}</h2>
        </div>
        <Link to="/details" className="flex items-center gap-2 text-sm font-medium text-brand-dark hover:underline">
          View all records <i className="fa-solid fa-arrow-right text-xs"></i>
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        <BudgetCard monthExpenses={monthExpenses} monthlyBudget={monthlyBudget} updateBudget={updateBudget} />
        <AddExpenseForm />
        <div className="grid gap-4 md:grid-cols-2 lg:col-span-2 lg:gap-6">
          <SpenderChart monthExpenses={monthExpenses} />
          <ScenarioChart monthExpenses={monthExpenses} />
        </div>
      </div>
    </main>
  )
}
