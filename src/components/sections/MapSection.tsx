import { MapPin } from 'lucide-react'
import Button from '@/components/ui/Button'
import type { SectionProps } from '@/types/template'

/**
 * Map. Server Component, following the pattern set by Hero.
 *
 * business.google_maps_embed holds whatever a client pasted into a dashboard
 * textarea. It is rendered on every page that carries this section, so it is
 * stored-XSS territory: a script tag, an onerror attribute, an iframe pointing
 * anywhere at all.
 *
 * The defence is not to sanitise their markup — it is never to render their
 * markup. We take the src URL out of whatever they pasted, check it against an
 * allowlist of Google Maps hosts, and build our own iframe from it. Nothing the
 * client supplies reaches the DOM as HTML, so dangerouslySetInnerHTML is not
 * needed and is not used.
 */

/** Google's own hosts, and only those: google.com, google.co.uk, google.de …
 *  optionally prefixed with www. or maps. Anchored at both ends so a hostname
 *  like "google.com.attacker.net" cannot match. */
const GOOGLE_HOST = /^(?:www\.|maps\.)?google\.[a-z]{2,3}(?:\.[a-z]{2})?$/

/**
 * Pulls a usable embed URL out of a pasted value, or returns null.
 *
 * Accepts either a full <iframe …> snippet (what the Google Maps "Share →
 * Embed a map" button copies) or a bare URL, since clients paste both.
 */
export function extractMapEmbedUrl(raw: string | null | undefined): string | null {
  const value = raw?.trim()
  if (!value) return null

  // If it looks like markup, take only the src attribute. Everything else in
  // the snippet — attributes, sibling tags, scripts — is discarded outright.
  const srcMatch = value.match(/\bsrc\s*=\s*["']([^"']+)["']/i)
  const candidate = srcMatch ? srcMatch[1] : value

  let url: URL
  try {
    url = new URL(candidate)
  } catch {
    return null
  }

  // https only: an http embed would be blocked as mixed content anyway, and
  // javascript:/data: must never survive this function.
  if (url.protocol !== 'https:') return null
  if (!GOOGLE_HOST.test(url.hostname)) return null
  if (!url.pathname.startsWith('/maps/embed')) return null

  // Rebuilt from the parsed URL rather than passed through, so only the parts
  // that survived validation are emitted.
  return url.toString()
}

export default function MapSection({ data, variant, label }: SectionProps) {
  const { business } = data
  const embedUrl = extractMapEmbedUrl(business?.google_maps_embed)

  const addressParts = [
    business?.address,
    business?.city,
    business?.state,
    business?.zip,
    business?.country,
  ].filter((part) => part && part.trim() !== '')
  const address = addressParts.join(', ')

  // Neither a valid map nor an address: nothing worth a section.
  if (!embedUrl && !address) return null

  const heading = label ?? 'Find us'
  const businessName = business?.name ?? ''

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-6 text-3xl font-bold text-balance text-text sm:text-4xl">{heading}</h2>

        {address ? (
          <p className="mb-6 flex items-start gap-2 text-text/70">
            <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            <span>{address}</span>
          </p>
        ) : null}

        {embedUrl ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-text/10 md:aspect-[21/9]">
            <iframe
              src={embedUrl}
              // An iframe without a title is an unlabelled frame to a screen
              // reader, and a flagged failure in every audit tool.
              title={businessName ? `Map showing ${businessName}` : 'Map'}
              // Below the fold on essentially every page it appears on, and a
              // maps embed is heavy.
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        ) : (
          // Address but no usable embed — either nothing was pasted or what was
          // pasted failed validation. A link still gets people there.
          <Button
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              [businessName, address].filter(Boolean).join(' ')
            )}`}
            external
            variant="outline"
          >
            Open in Google Maps
          </Button>
        )}
      </div>
    </section>
  )
}
