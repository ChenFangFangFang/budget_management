import { scenarioOf, spenderOf, tagOf } from '../../lib/constants'
import { fmtDate, money } from '../../lib/format'
import { ScenarioIcon, TagChip } from './recordParts'

export default function RecordsList({ rows, onDelete }) {
  return (
    <ul className="divide-y divide-slate-100 md:hidden">
      {rows.map((e) => {
        const t = tagOf(e.tag)
        const s = scenarioOf(e.scenario)
        const p = spenderOf(e.spender)
        return (
          <li key={e.id} className="flex items-center gap-3 px-4 py-3.5">
            <ScenarioIcon scenario={s} size="h-11 w-11" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-medium text-slate-900">{s.name}</p>
                <TagChip tag={t} />
              </div>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                {e.comment ? e.comment : <span className="text-slate-300">No comment</span>}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                {fmtDate(e.expense_date)} ·
                {p.avatar ? <img src={p.avatar} alt="" className="h-4 w-4 rounded-full object-cover" /> : null}
                {p.id}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <p className="font-semibold text-slate-900">{money(e.amount)}</p>
              <button
                type="button"
                onClick={() => onDelete(e)}
                className="grid h-8 w-8 place-items-center rounded-full text-slate-300 transition hover:bg-red-50 hover:text-red-500"
                aria-label={`Delete ${s.name} expense of ${money(e.amount)}`}
              >
                <i className="fa-regular fa-trash-can text-sm"></i>
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
