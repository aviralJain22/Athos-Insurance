export default function Pagination({ page, pageCount, pageSize, totalItems, onPageChange, onPageSizeChange }) {
  const pageNumbers = []
  const windowSize = 10
  const start = Math.max(1, Math.min(page - Math.floor(windowSize / 2), pageCount - windowSize + 1))
  for (let p = Math.max(1, start); p <= Math.min(pageCount, start + windowSize - 1); p++) {
    pageNumbers.push(p)
  }

  const firstItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const lastItem = Math.min(page * pageSize, totalItems)

  return (
    <div className="pagination">
      <div className="page-numbers">
        <button disabled={page === 1} onClick={() => onPageChange(1)}>
          «
        </button>
        <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>
          ‹
        </button>
        {pageNumbers.map((p) => (
          <button key={p} className={p === page ? 'current' : ''} onClick={() => onPageChange(p)}>
            {p}
          </button>
        ))}
        <button disabled={page === pageCount || pageCount === 0} onClick={() => onPageChange(page + 1)}>
          ›
        </button>
        <button disabled={page === pageCount || pageCount === 0} onClick={() => onPageChange(pageCount)}>
          »
        </button>
      </div>

      <div className="page-size">
        <select value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))}>
          {[10, 25, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <span>items per page</span>
      </div>

      <div className="page-summary">
        {firstItem} - {lastItem} of {totalItems} items
      </div>
    </div>
  )
}
