import { formatColumnLabel } from '../../utils/csv'

export default function DataTable({
  columns,
  rows,
  totalFiltered,
  page,
  totalPages,
  pageSize,
  onPrev,
  onNext,
}) {
  if (!columns.length) {
    return <p className="hint">Upload a CSV file to view its data.</p>
  }

  if (totalFiltered === 0) {
    return <p className="hint">No matching rows.</p>
  }

  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalFiltered)

  return (
    <div className="table-wrap">
      <div className="table-meta">
        <span>
          Showing {start}–{end} of {totalFiltered} (filtered)
        </span>
        <span>
          Page {page} of {totalPages}
        </span>
        <div className="pager">
          <button type="button" onClick={onPrev} disabled={page <= 1}>
            Prev
          </button>
          <button type="button" onClick={onNext} disabled={page >= totalPages}>
            Next
          </button>
        </div>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th className="col-index">#</th>
              {columns.map((col) => (
                <th key={col}>{formatColumnLabel(col)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <td className="col-index">{(page - 1) * pageSize + i + 1}</td>
                {columns.map((col) => {
                  const cell = row[col] ?? ''
                  return (
                    <td key={col} title={String(cell)}>
                      {cell}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
