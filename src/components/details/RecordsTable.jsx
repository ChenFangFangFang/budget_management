import { scenarioOf, spenderOf, tagOf } from '../../lib/constants'
import { fmtDate, money } from '../../lib/format'
import { ScenarioIcon, TagChip } from './recordParts'

export default function RecordsTable({ rows, onDelete }) {
  return (
    <div className="hidden md:block">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
          <tr>
            <th scope="col" className="px-6 py-3 font-medium">
              Date
            </th>
            <th scope="col" className="px-3 py-3 font-medium">
              Scenario
            </th>
            <th scope="col" className="px-3 py-3 font-medium">
              Tag
            </th>
            <th scope="col" className="px-3 py-3 font-medium">
              Spender
            </th>
            <th scope="col" className="px-3 py-3 font-medium">
              Comment
            </th>
            <th scope="col" className="px-3 py-3 text-right font-medium">
              Amount
            </th>
            <th scope="col" className="px-6 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((e) => {
            const t = tagOf(e.tag)
            const s = scenarioOf(e.scenario)
            const p = spenderOf(e.spender)
            return (
              <tr key={e.id} className="hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-6 py-3.5 text-slate-500">{fmtDate(e.expense_date, true)}</td>
                <td className="px-3 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <ScenarioIcon scenario={s} />
                    <span className="font-medium text-slate-900">{s.name}</span>
                  </div>
                </td>
                <td className="px-3 py-3.5">
                  <TagChip tag={t} />
                </td>
                <td className="px-3 py-3.5">
                  <div className="flex items-center gap-2">
                    {p.avatar ? <img src={p.avatar} alt="" className="h-6 w-6 rounded-full object-cover" /> : null}
                    {p.id}
                  </div>
                </td>
                <td className="max-w-[16rem] truncate px-3 py-3.5 text-slate-500" title={e.comment || ''}>
                  {e.comment ? e.comment : <span className="text-slate-300">—</span>}
                </td>
                <td className="whitespace-nowrap px-3 py-3.5 text-right font-semibold text-slate-900">
                  {money(e.amount)}
                </td>
                <td className="px-6 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onDelete(e)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                    aria-label={`Delete ${s.name} expense of ${money(e.amount)}`}
                  >
                    <i className="fa-regular fa-trash-can"></i>Delete
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
