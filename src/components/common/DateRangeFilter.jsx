import { DATE_PRESETS } from '../../constants/csvFilter';
import { getPresetRange } from '../../utils/csv';

export default function DateRangeFilter({
  visible,
  from,
  to,
  onRangeChange,
  onClear
}) {
  if (!visible) return null;
  return (
    <div className="date-range">
      <div className="date-range-row">
        <label>
          From
          <input
            type="date"
            value={from}
            onChange={e => onRangeChange({ from: e.target.value, to })}
          />
        </label>
        <label>
          To
          <input
            type="date"
            value={to}
            onChange={e => onRangeChange({ from, to: e.target.value })}
          />
        </label>
        {(from || to) && (
          <button type="button" onClick={onClear}>
            Clear
          </button>
        )}
      </div>
      <div className="date-presets">
        {DATE_PRESETS.map(preset => (
          <button
            key={preset.id}
            type="button"
            className="date-preset"
            onClick={() => onRangeChange(getPresetRange(preset.id))}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
