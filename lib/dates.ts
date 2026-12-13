/** "October 2026" → "2026-10": the month an article is dated, as ISO 8601. */
export function isoMonth(label: string): string {
  const d = new Date(`1 ${label}`)
  if (Number.isNaN(d.getTime())) throw new Error(`Unparseable article date: ${label}`)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}
