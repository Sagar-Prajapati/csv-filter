import { OPERATORS } from '../../constants/csvFilter'
import { formatColumnLabel } from '../../utils/csv'

export default function FilterBar({
  columns,
  filters,
  onAdd,
  onChange,
  onRemove,
  onClear,
}) {
  if (!columns.length) return null

  return (
    <div className="filters">
      <div className="filters-actions">
        <button type="button" onClick={onAdd}>
          Add filter
        </button>
        {filters.length > 0 && (
          <button type="button" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>

      {filters.map((filter) => (
        <div key={filter.id} className="filter-row">
          <select
            value={filter.column}
            onChange={(e) => onChange(filter.id, { column: e.target.value })}
          >
            {columns.map((col) => (
              <option key={col} value={col}>
                {formatColumnLabel(col)}
              </option>
            ))}
          </select>

          <select
            value={filter.operator}
            onChange={(e) => onChange(filter.id, { operator: e.target.value })}
          >
            {OPERATORS.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>

          {filter.operator !== 'isEmpty' && (
            <input
              type="text"
              value={filter.value}
              placeholder="Value"
              onChange={(e) => onChange(filter.id, { value: e.target.value })}
            />
          )}

          <button type="button" onClick={() => onRemove(filter.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}
