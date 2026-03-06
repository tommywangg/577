const DATE_PREFIX = /^(\d{4})[-/](\d{2})[-/](\d{2})/;

export function extractEventDateKey(value: string): string {
  if (!value) return '';
  const trimmed = value.trim();
  const match = trimmed.match(DATE_PREFIX);
  if (!match) return '';
  return `${match[1]}-${match[2]}-${match[3]}`;
}

export function formatEventDateLabel(
  value: string,
  options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }
): string {
  const key = extractEventDateKey(value);
  if (!key) return 'Date TBD';

  const [year, month, day] = key.split('-').map(Number);
  // Use a fixed local date (no timezone offset drift) for display.
  const localDate = new Date(year, month - 1, day, 12, 0, 0);
  return localDate.toLocaleDateString('en-US', options);
}

