export function isCsvFile(file) {
  if (file.name.toLowerCase().endsWith('.csv')) return true;
  return file.type === 'text/csv' || file.type === 'application/vnd.ms-excel';
}

export function matchFilter(row, filter) {
  const cell = String(row[filter.column] ?? '');
  const value = filter.value.trim();

  if (filter.operator === 'isEmpty') {
    return cell.trim() === '';
  }

  // Ignore incomplete filters so half-filled ones don't wipe the table
  if (!value) return true;

  const cellLower = cell.toLowerCase();
  const valueLower = value.toLowerCase();

  if (filter.operator === 'contains') return cellLower.includes(valueLower);
  if (filter.operator === 'equals') return cellLower === valueLower;
  if (filter.operator === 'startsWith') return cellLower.startsWith(valueLower);
  return true;
}

export function formatColumnLabel(key) {
  return String(key)
    .replace(/[_-]+/g, ' ')
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase());
}

function formatDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function findDateColumn(columns) {
  const exact = columns.find(c => c.toLowerCase() === 'date');
  if (exact) return exact;
  return columns.find(c => /date/i.test(c)) || '';
}

export function inDateRange(row, column, from, to) {
  if (!column || (!from && !to)) return true;

  const raw = String(row[column] ?? '').trim();
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!iso) return false;

  const key = `${iso[1]}-${iso[2]}-${iso[3]}`;
  if (from && key < from) return false;
  if (to && key > to) return false;
  return true;
}

export function getPresetRange(presetId) {
  const today = new Date();
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (presetId === 'today') {
    const day = formatDate(end);
    return { from: day, to: day };
  }

  if (presetId === 'last7') {
    const start = new Date(end);
    start.setDate(start.getDate() - 6);
    return { from: formatDate(start), to: formatDate(end) };
  }

  if (presetId === 'thisMonth') {
    const start = new Date(end.getFullYear(), end.getMonth(), 1);
    return { from: formatDate(start), to: formatDate(end) };
  }

  return { from: '', to: '' };
}
