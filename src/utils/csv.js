export function isCsvFile(file) {
  if (file.name.toLowerCase().endsWith('.csv')) return true
  return (
    file.type === 'text/csv' || file.type === 'application/vnd.ms-excel'
  )
}

export function matchFilter(row, filter) {
  const cell = String(row[filter.column] ?? '')
  const value = filter.value.trim()

  if (filter.operator === 'isEmpty') {
    return cell.trim() === ''
  }

  // Ignore incomplete filters so half-filled ones don't wipe the table
  if (!value) return true

  const cellLower = cell.toLowerCase()
  const valueLower = value.toLowerCase()

  if (filter.operator === 'contains') return cellLower.includes(valueLower)
  if (filter.operator === 'equals') return cellLower === valueLower
  if (filter.operator === 'startsWith') return cellLower.startsWith(valueLower)
  return true
}

export function formatColumnLabel(key) {
  return String(key)
    .replace(/[_-]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}
