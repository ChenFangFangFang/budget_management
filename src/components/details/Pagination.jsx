function pageNumbers(cur, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const set = new Set([1, total, cur - 1, cur, cur + 1])
  if (cur <= 3) [2, 3, 4].forEach((n) => set.add(n))
  if (cur >= total - 2) [total - 1, total - 2, total - 3].forEach((n) => set.add(n))
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b)
  return nums.flatMap((n, i) => (i && n - nums[i - 1] > 1 ? ['…', n] : [n]))
}

const btn =
  'grid h-9 min-w-9 place-items-center rounded-lg px-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-30'

export default function Pagination({ count, pages, page, pageSize, onPageChange }) {
  if (count === 0) return null
  const first = (page - 1) * pageSize + 1
  const last = Math.min(page * pageSize, count)

  return (
    <nav
      className="flex items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 md:px-6"
      aria-label="Pagination"
    >
      <p className="text-xs text-slate-400">
        {first}–{last} of {count}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={`${btn} text-slate-500 hover:bg-slate-100`}
          aria-label="Previous page"
        >
          <i className="fa-solid fa-chevron-left text-xs"></i>
        </button>
        {pageNumbers(page, pages).map((n, idx) =>
          n === '…' ? (
            <span key={`gap-${idx}`} className="px-1 text-slate-300">
              …
            </span>
          ) : (
            <button
              key={n}
              type="button"
              onClick={() => onPageChange(n)}
              aria-current={n === page ? 'page' : undefined}
              className={`${btn} ${
                n === page ? 'bg-brand font-semibold text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {n}
            </button>
          ),
        )}
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === pages}
          className={`${btn} text-slate-500 hover:bg-slate-100`}
          aria-label="Next page"
        >
          <i className="fa-solid fa-chevron-right text-xs"></i>
        </button>
      </div>
    </nav>
  )
}
