import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Business, WorkingHours } from '@/types/database'
import type { NavItem } from '@/types/template'

export interface FooterProps {
  business: Business | null
  items: NavItem[]
  className?: string
}

/* lucide-react v1 removed every brand icon, so these are inlined. Single-path
 * 24×24 glyphs using currentColor — they inherit link colour like any icon. */
const socialIcons = {
  facebook: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  instagram:
    'M12 2c2.7 0 3.1 0 4.1.06 1 .05 1.7.2 2.3.44a4.6 4.6 0 0 1 1.7 1.1 4.6 4.6 0 0 1 1.1 1.7c.24.6.4 1.3.44 2.3.05 1 .06 1.4.06 4.1s0 3.1-.06 4.1c-.05 1-.2 1.7-.44 2.3a4.9 4.9 0 0 1-2.8 2.8c-.6.24-1.3.4-2.3.44-1 .05-1.4.06-4.1.06s-3.1 0-4.1-.06c-1-.05-1.7-.2-2.3-.44a4.9 4.9 0 0 1-2.8-2.8c-.24-.6-.4-1.3-.44-2.3C2.01 15.1 2 14.7 2 12s0-3.1.06-4.1c.05-1 .2-1.7.44-2.3a4.9 4.9 0 0 1 2.8-2.8c.6-.24 1.3-.4 2.3-.44C8.9 2.01 9.3 2 12 2m0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6m5.5-3.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4',
  twitter:
    'M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6 22H2.9l7.5-8.6L2.5 2H9l4.5 6.7zm-1.1 18h1.7L7.3 3.8H5.4z',
  linkedin:
    'M6.9 8.5v12H3V8.5zM4.9 2.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6M21 13.7v6.8h-3.9v-6.3c0-1.6-.6-2.6-2-2.6-1.1 0-1.7.7-2 1.4-.1.3-.1.6-.1 1v6.5H9.2s.05-10.9 0-12h3.9v1.7a3.9 3.9 0 0 1 3.5-1.9c2.5 0 4.4 1.7 4.4 5.4',
  youtube:
    'M23 7.5a3 3 0 0 0-2.1-2.1C19 4.9 12 4.9 12 4.9s-7 0-8.9.5A3 3 0 0 0 1 7.5C.5 9.4.5 12 .5 12s0 2.6.5 4.5a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.5.5-4.5s0-2.6-.5-4.5M9.8 15.4V8.6l5.8 3.4z',
  tiktok:
    'M16.6 2h-3.3v13.4a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.4a6 6 0 1 0 5.2 6V8.9a6.8 6.8 0 0 0 4 1.3V6.9a3.9 3.9 0 0 1-4-4.9',
} as const

type SocialKey = keyof typeof socialIcons

/** Only links the client has actually filled in are rendered — an empty column
 *  of dead social icons looks worse than none (CLAUDE.md §6). */
const socialFields: [SocialKey, string, keyof Business][] = [
  ['facebook', 'Facebook', 'facebook_url'],
  ['instagram', 'Instagram', 'instagram_url'],
  ['twitter', 'X (Twitter)', 'twitter_url'],
  ['linkedin', 'LinkedIn', 'linkedin_url'],
  ['youtube', 'YouTube', 'youtube_url'],
  ['tiktok', 'TikTok', 'tiktok_url'],
]

function SocialIcon({ name }: { name: SocialKey }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
      <path d={socialIcons[name]} />
    </svg>
  )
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
  const socials = socialFields
    .map(([key, label, field]) => ({ key, label, url: business?.[field] }))
    .filter((social): social is { key: SocialKey; label: string; url: string } =>
      typeof social.url === 'string' && social.url.trim() !== ''
    )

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
                      href={social.url}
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
