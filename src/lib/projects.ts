/**
 * Shared helpers for the projects module, so the listing section, the detail
 * page and the dashboard all agree on URLs, date wording and how a project's
 * service ids resolve.
 */
import type { Project, Service } from '@/types/database'

export function projectHref(project: { slug: string }): string {
  return `/projects/${project.slug}`
}

/**
 * completed_on is a DATE column ('YYYY-MM-DD'), so it is formatted in UTC —
 * exactly the reasoning BlogManager's DATE_FORMAT uses for published_at. A
 * local-time format would show the previous day for anyone west of Greenwich.
 *
 * Month and year only: "March 2026" is how a portfolio dates a job, and the
 * exact day is noise the client rarely means to publish.
 */
const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatProjectDate(value: string | null): string | null {
  if (!value) return null
  // A bare 'YYYY-MM-DD' is parsed as UTC midnight by Date, which is what the
  // UTC formatter above expects.
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return DATE_FORMAT.format(date)
}

/**
 * The services a project used, resolved against the live services list.
 *
 * service_ids is a JSONB array rather than a join table (see migration 0006),
 * so it carries no referential integrity: an id can outlive the service it
 * points at. Anything that no longer resolves is dropped silently, which is
 * the same outcome an ON DELETE CASCADE would have produced.
 *
 * Order follows the services list, not the stored id order, so the project
 * page lists them in the same order the /services page does.
 */
export function resolveProjectServices(project: Project, services: Service[]): Service[] {
  const ids = project.service_ids
  if (!ids || ids.length === 0) return []

  const wanted = new Set(ids)
  return services.filter((service) => wanted.has(service.id))
}
