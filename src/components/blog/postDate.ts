/**
 * published_at is stored anchored to UTC midnight (see resolvePublishedAt in
 * lib/actions/posts.ts), so it must be formatted in UTC as well — a local-time
 * format would render the previous day for every visitor west of Greenwich,
 * and, worse, would disagree with the date the client picked in the dashboard.
 */
const DISPLAY_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

/** Human-readable post date, or null when there's nothing valid to show. */
export function formatPostDate(value: string | null): string | null {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return DISPLAY_FORMAT.format(date)
}

/** The `datetime` attribute for a <time> element — an ISO date, not prose. */
export function toDateTimeAttr(value: string | null): string | undefined {
  if (!value) return undefined
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return undefined
  return date.toISOString()
}
