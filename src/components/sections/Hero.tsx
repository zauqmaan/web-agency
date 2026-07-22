import Image from 'next/image'
import { Phone } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { Business } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * Hero. The first implemented section, so it is also the reference for the
 * other sixteen:
 *
 *   - takes { data, colors, variant, label } and nothing else
 *   - reads colour through the brand utilities (bg-primary, text-text …), never
 *     the `colors` prop directly — that prop exists for the rare case a value
 *     must reach an inline style or a canvas
 *   - every next/image carries explicit `sizes`
 *   - renders something deliberate when its data is missing, never a crash
 *
 * An unknown `variant` falls back to the default look rather than rendering
 * nothing, so a typo in a template config degrades instead of blanking the page.
 */

/** business.hero_image_url → template images.hero → null (brand gradient).
 *  Same database-first, template-fallback order as resolveColors. */
function resolveHeroImage(business: Business | null, images?: Record<string, string>) {
  const fromDatabase = business?.hero_image_url?.trim()
  if (fromDatabase) {
    return {
      src: fromDatabase,
      // NULL alt means the client marked it decorative. Empty alt is correct
      // there — inventing text would be worse than none, since the headline
      // beside it already carries the meaning.
      alt: business?.hero_image_alt?.trim() ?? '',
    }
  }

  const fromTemplate = images?.hero?.trim()
  if (fromTemplate) {
    // Template artwork is scene-setting behind a headline, so it is decorative.
    return { src: fromTemplate, alt: '' }
  }

  return null
}

function HeroActions({ business, onDark = false }: { business: Business | null; onDark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button href="/contact" size="lg">
        Get in touch
      </Button>

      {/* Only when a number exists — a dead "Call us" is worse than one button. */}
      {business?.phone ? (
        <Button
          href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}
          variant="outline"
          size="lg"
          /* Over the dark overlay the outline variant's brand-coloured border
           * and text can fall well below AA — the palette is checked against the
           * page background, not against a photo. White is the only foreground
           * guaranteed to work there. */
          className={cn(
            onDark && 'border-white text-white hover:bg-white hover:text-secondary'
          )}
        >
          <Phone aria-hidden="true" className="size-4" />
          {business.phone}
        </Button>
      ) : null}
    </div>
  )
}

export default function Hero({ data, variant, label, images }: SectionProps) {
  const { business } = data
  const image = resolveHeroImage(business, images)

  const headline = label ?? business?.name ?? 'Welcome'
  const tagline = business?.tagline

  if (variant === 'split-image-text') {
    return (
      <section data-variant={variant} className="bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-20">
          <div>
            <h1 className="text-3xl font-bold text-balance text-text sm:text-4xl md:text-5xl">
              {headline}
            </h1>
            {tagline ? (
              <p className="mt-4 max-w-prose text-lg text-pretty text-text/70">{tagline}</p>
            ) : null}
            <div className="mt-8">
              <HeroActions business={business} />
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                // Half the viewport from md up, full width below.
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            ) : (
              // No image at all: a brand gradient rather than an empty box, so a
              // deployment with nothing uploaded still looks intentional.
              <div
                aria-hidden="true"
                className="size-full bg-gradient-to-br from-primary to-secondary"
              />
            )}
          </div>
        </div>
      </section>
    )
  }

  // 'full-image-overlay' and anything unrecognised.
  return (
    <section
      data-variant={variant}
      className="relative flex min-h-[70vh] items-center justify-center overflow-hidden md:min-h-[85vh]"
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          // Always full-bleed, at every breakpoint.
          sizes="100vw"
          className="object-cover"
          priority
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-primary to-secondary"
        />
      )}

      {/* The overlay is what makes white text legible over an arbitrary photo.
       *  Without it contrast depends entirely on whatever the client uploaded,
       *  which is not something the colour picker can check. */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0',
          image
            ? 'bg-gradient-to-b from-black/60 via-black/45 to-black/70'
            : 'bg-black/25'
        )}
      />

      <div className="relative mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-balance text-white drop-shadow-sm sm:text-5xl md:text-6xl">
          {headline}
        </h1>
        {tagline ? (
          <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-white/90 sm:text-xl">
            {tagline}
          </p>
        ) : null}
        <div className="mt-8 flex justify-center">
          <HeroActions business={business} onDark />
        </div>
      </div>
    </section>
  )
}
