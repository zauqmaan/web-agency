import Image from 'next/image'
import Button from '@/components/ui/Button'
import type { Business } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * About. Server Component — nothing here is interactive, so the client boundary
 * stays with the sections that genuinely need it (CLAUDE.md §6).
 *
 * Follows the pattern set by Hero: same four props, brand utilities rather than
 * the `colors` object, explicit `sizes` on every image, and an unknown variant
 * falling through to the default look instead of rendering nothing.
 */

/** business.about_image_url → template images.about → null (brand gradient). */
function resolveAboutImage(business: Business | null, images?: Record<string, string>) {
  const fromDatabase = business?.about_image_url?.trim()
  if (fromDatabase) {
    return { src: fromDatabase, alt: business?.about_image_alt?.trim() ?? '' }
  }

  const fromTemplate = images?.about?.trim()
  if (fromTemplate) return { src: fromTemplate, alt: '' }

  return null
}

export default function AboutSection({ data, variant, label, images }: SectionProps) {
  const { business } = data
  const description = business?.description?.trim()

  // An about section with no copy is not worth a heading and an empty column —
  // it renders nothing rather than a hollow band. The homepage simply skips it,
  // which is the graceful state for a section whose content is absent entirely.
  if (!description) return null

  const image = resolveAboutImage(business, images)
  const heading = label ?? `About ${business?.name ?? 'us'}`

  // Blank lines in the textarea become paragraphs. Rendering the raw string in
  // one <p> would collapse every break the client typed.
  const paragraphs = description.split(/\n\s*\n/).filter((part) => part.trim() !== '')

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-20">
        {/* Image first in the DOM but second on screen at md+, so the reading
         *  order stays heading → copy for screen readers and keyboard users. */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:order-2">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="size-full bg-gradient-to-br from-primary to-secondary"
            />
          )}
        </div>

        <div className="md:order-1">
          <h2 className="text-3xl font-bold text-balance text-text sm:text-4xl">{heading}</h2>

          {business?.tagline ? (
            <p className="mt-3 text-lg text-pretty text-primary">{business.tagline}</p>
          ) : null}

          <div className="mt-5 space-y-4 text-pretty text-text/70">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8">
            <Button href="/contact" variant="outline">
              Get in touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
