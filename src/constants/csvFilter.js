export const PAGE_SIZE = 100;
export const MAX_BYTES = 5 * 1024 * 1024;

export const OPERATORS = [
  { value: 'contains', label: 'contains' },
  { value: 'equals', label: 'equals' },
  { value: 'startsWith', label: 'starts with' },
  { value: 'isEmpty', label: 'is empty' }
];

export const DATE_PRESETS = [
  { id: 'today', label: 'Today' },
  { id: 'last7', label: 'Last 7 days' },
  { id: 'thisMonth', label: 'This month' }
];
