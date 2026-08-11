import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import SocialIcon, { SOCIAL_FIELDS } from '@/components/ui/SocialIcon'
import { cn } from '@/lib/utils'
import type { Business, WorkingHours } from '@/types/database'
import type { NavItem } from '@/types/template'

export interface FooterProps {
  business: Business | null
  items: NavItem[]
  className?: string
}

/** "monday" → "Monday". The column is free text, so nothing is assumed beyond
 *  it being a word. */
function formatDay(day: string) {
  const trimmed = day.trim()
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

function formatHours(entry: WorkingHours) {
  if (entry.closed) return 'Closed'
  if (!entry.open || !entry.close) return '—'
  return `${entry.open} – ${entry.close}`
}

/** Single-line address from whichever parts exist. */
function formatAddress(business: Business) {
  return [business.address, business.city, business.state, business.zip, business.country]
    .filter((part) => part && part.trim() !== '')
    .join(', ')
}

export default function Footer({ business, items, className }: FooterProps) {
  // Every block below is conditional. A brand-new deployment has one business
  // row and nothing else filled in; the footer has to look deliberate anyway.
  const address = business ? formatAddress(business) : ''
  const hours = business?.working_hours?.filter((entry) => entry.day?.trim()) ?? []
  // Only links the client has actually filled in are rendered — a column of
  // dead social icons looks worse than none (CLAUDE.md §6).
  const socials = SOCIAL_FIELDS.map((field) => ({
    ...field,
    url: business?.[field.column],
  })).filter((social) => social.url && social.url.trim() !== '')

  // Baked at build time on a statically prerendered page, so this advances when
  // the site is next rebuilt or revalidated rather than exactly at midnight on
  // 1 January. Accurate enough for a copyright line, and not worth shipping a
  // client component for.
  const year = new Date().getFullYear()

  return (
    <footer className={cn('border-t border-text/10 bg-background text-text', className)}>
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-lg font-semibold">{business?.name ?? 'Our business'}</h2>
            {business?.tagline ? (
              <p className="mt-2 text-sm text-text/70">{business.tagline}</p>
            ) : null}

            {socials.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.url ?? undefined}
                      target="_blank"
                      // noreferrer alongside noopener: without it the target page
                      // can read the referring URL, and on a client site that is
                      // needless leakage.
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex size-9 items-center justify-center rounded-md text-text/70 transition hover:bg-text/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <SocialIcon name={social.key} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {items.length > 0 ? (
            <nav aria-label="Footer">
              <h2 className="text-sm font-semibold tracking-wide uppercase">Explore</h2>
              <ul className="mt-3 space-y-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-text/70 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          {business && (address || business.phone || business.email) ? (
            <div>
              <h2 className="text-sm font-semibold tracking-wide uppercase">Contact</h2>
              <ul className="mt-3 space-y-3 text-sm text-text/70">
                {address ? (
                  <li className="flex gap-2">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{address}</span>
                  </li>
                ) : null}
                {business.phone ? (
                  <li className="flex gap-2">
                    <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <a
                      href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
                      className="transition hover:text-primary"
                    >
                      {business.phone}
                    </a>
                  </li>
                ) : null}
                {business.email ? (
                  <li className="flex gap-2">
                    <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <a
                      href={`mailto:${business.email}`}
                      className="break-all transition hover:text-primary"
                    >
                      {business.email}
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          ) : null}

          {hours.length > 0 ? (
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
                <Clock aria-hidden="true" className="size-4 text-primary" />
                Opening hours
              </h2>
              {/* A description list, not a table: this is name/value pairs, and
               *  a <table> here would announce row and column noise. */}
              <dl className="mt-3 space-y-1.5 text-sm">
                {hours.map((entry) => (
                  <div key={entry.day} className="flex justify-between gap-3">
                    <dt className="text-text/70">{formatDay(entry.day)}</dt>
                    <dd className={cn('text-right', entry.closed ? 'text-text/50' : 'text-text')}>
                      {formatHours(entry)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-text/10 pt-6 text-sm text-text/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business?.name ?? 'Our business'}. All rights reserved.
          </p>
          <ul className="flex gap-4">
            <li>
              <Link
                href="/privacy"
                className="transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Privacy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
