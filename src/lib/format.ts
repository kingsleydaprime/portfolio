const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2025-05" -> "May 2025"; "Present" -> "now" */
export function formatMonth(value: string) {
  if (!value || value.toLowerCase() === 'present') return 'now'
  const [y, m] = value.split('-').map(Number)
  return m ? `${MONTHS[m - 1]} ${y}` : String(y)
}

export function formatRange(start: string, end: string) {
  return `${formatMonth(start)} → ${formatMonth(end)}`
}

function toMonths(value: string) {
  if (!value || value.toLowerCase() === 'present') {
    const d = new Date()
    return d.getFullYear() * 12 + d.getMonth()
  }
  const [y, m] = value.split('-').map(Number)
  return y * 12 + ((m || 1) - 1)
}

/** inclusive month count between two "YYYY-MM" values */
export function monthsBetween(start: string, end: string) {
  return Math.max(1, toMonths(end) - toMonths(start) + 1)
}

export function formatDuration(start: string, end: string) {
  const total = monthsBetween(start, end)
  const y = Math.floor(total / 12)
  const m = total % 12
  return [y ? `${y} yr` : '', m ? `${m} mo` : ''].filter(Boolean).join(' ')
}

export function monthIndex(value: string) {
  return toMonths(value)
}

export const isCurrent = (end: string) => !end || end.toLowerCase() === 'present'

/** Android builds are hosted on Google Drive, so they download rather than open a demo. */
export const isDownload = (url: string) => url.includes('drive.google.com')

/** Current roles first, then the most recently ended; ties go to the later start. */
export const byMostRecent = (a: { startDate: string; endDate: string }, b: { startDate: string; endDate: string }) =>
  Number(isCurrent(b.endDate)) - Number(isCurrent(a.endDate)) ||
  monthIndex(b.endDate) - monthIndex(a.endDate) ||
  monthIndex(b.startDate) - monthIndex(a.startDate)
