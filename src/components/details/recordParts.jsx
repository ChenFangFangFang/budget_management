export function TagChip({ tag }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium ${tag.soft}`}>
      <i className={`fa-solid ${tag.icon} text-[9px]`}></i>
      {tag.name}
    </span>
  )
}

export function ScenarioIcon({ scenario, size = 'h-8 w-8 text-xs' }) {
  return (
    <span
      className={`grid ${size} shrink-0 place-items-center rounded-xl`}
      style={{ background: `${scenario.color}1a`, color: scenario.color }}
    >
      <i className={`fa-solid ${scenario.icon}`}></i>
    </span>
  )
}
