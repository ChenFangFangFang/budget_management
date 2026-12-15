import { useMemo, useRef, useState } from 'react'
import { useData } from '../context/DataContext'
import { useConfirm } from '../context/ConfirmContext'
import { useToast } from '../context/ToastContext'
import { scenarioOf } from '../lib/constants'
import { esc, fmtDate, money, monthRange, sum } from '../lib/format'
import Filters from '../components/details/Filters'
import RecordsTable from '../components/details/RecordsTable'
import RecordsList from '../components/details/RecordsList'
import Pagination from '../components/details/Pagination'

const PAGE_SIZE = 10

export default function DetailsPage() {
  const { expenses, deleteExpense } = useData()
  const confirm = useConfirm()
  const toast = useToast()
  const recordsRef = useRef(null)

  const now = useMemo(() => new Date(), [])
  const thisMonth = useMemo(() => monthRange(now), [now])
  const presets = useMemo(
    () => [
      { id: 'month', label: 'This month', range: () => thisMonth },
      { id: 'last', label: 'Last month', range: () => monthRange(new Date(now.getFullYear(), now.getMonth() - 1, 1)) },
      { id: 'year', label: 'This year', range: () => ({ start: `${now.getFullYear()}-01-01`, end: `${now.getFullYear()}-12-31` }) },
      { id: 'all', label: 'All time', range: () => ({ start: '', end: '' }) },
    ],
    [now, thisMonth],
  )

  const [filters, setFilters] = useState({ tag: 'all', from: thisMonth.start, to: thisMonth.end })
  const [page, setPage] = useState(1)

  const updateFilters = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }))
    setPage(1)
  }

  const handleDateChange = ({ from, to }) => {
    let f = from
    let t = to
    if (f && t && f > t) [f, t] = [t, f]
    updateFilters({ from: f, to: t })
  }

  const handlePreset = (preset) => {
    const r = preset.range()
    updateFilters({ from: r.start, to: r.end })
  }

  const filtered = useMemo(
    () =>
      expenses.filter(
        (e) =>
          (!filters.from || e.expense_date >= filters.from) &&
          (!filters.to || e.expense_date <= filters.to) &&
          (filters.tag === 'all' || e.tag === filters.tag),
      ),
    [expenses, filters],
  )

  const total = useMemo(() => sum(filtered), [filtered])
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(Math.max(1, page), pages)
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const changePage = (n) => {
    setPage(n)
    recordsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: 'Delete this expense?',
      message: `${esc(scenarioOf(item.scenario).name)} · <b class="font-semibold text-slate-700">${money(item.amount)}</b> on ${fmtDate(item.expense_date, true)}.<br>This cannot be undone.`,
      confirmText: 'Delete',
      danger: true,
    })
    if (!ok) return
    try {
      await deleteExpense(item.id)
      toast('Expense deleted')
    } catch (err) {
      console.error('Error deleting expense:', err)
      toast('Failed to delete expense', 'error')
    }
  }

  const empty = filtered.length === 0

  return (
    <main className="mx-auto max-w-6xl space-y-4 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-28 md:space-y-6 md:px-8 md:pt-8 md:pb-12">
      <h2 className="hidden text-2xl font-bold text-slate-900 md:block">Expense details</h2>

      <Filters
        tag={filters.tag}
        from={filters.from}
        to={filters.to}
        presets={presets}
        onTagChange={(tag) => updateFilters({ tag })}
        onDateChange={handleDateChange}
        onPreset={handlePreset}
      />

      <section aria-labelledby="records-title" className="overflow-hidden rounded-3xl bg-white shadow-sm" ref={recordsRef}>
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5 md:px-6">
          <h3 id="records-title" className="text-sm text-slate-500">
            <span className="font-semibold text-slate-900">{filtered.length}</span> records
          </h3>
          <p className="text-sm text-slate-500">
            Total <span className="font-semibold text-slate-900">{money(total)}</span>
          </p>
        </div>

        <RecordsTable rows={rows} onDelete={handleDelete} />
        <RecordsList rows={rows} onDelete={handleDelete} />

        <div className={`${empty ? 'flex' : 'hidden'} flex-col items-center px-6 py-14 text-center`}>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-xl text-slate-400">
            <i className="fa-regular fa-folder-open"></i>
          </span>
          <p className="mt-3 font-medium text-slate-700">No expenses found</p>
          <p className="mt-1 text-sm text-slate-400">Try another tag or widen the date range.</p>
        </div>

        <Pagination
          count={filtered.length}
          pages={pages}
          page={safePage}
          pageSize={PAGE_SIZE}
          onPageChange={changePage}
        />
      </section>
    </main>
  )
}
