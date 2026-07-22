import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Clock } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import type { SectionProps } from '@/types/template'

/**
 * A single service.
 *
 * Takes the same { data, colors, variant, label } as every other section, which
 * leaves it no way to name *which* service — so by convention it renders
 * `data.services[0]` and the /services/[slug] page is responsible for narrowing
 * the array to the one it resolved from the slug.
 *
 * That keeps the section contract uniform (CLAUDE.md §4) at the cost of an
 * implicit convention. If more detail-type sections appear and this starts
 * biting, the alternative is a `slug` field on SectionProps — but one section
 * did not justify widening the shape every section has to carry.
 */
export default function ServiceDetail({ data, variant, label }: SectionProps) {
  const service = data.services[0]

  // Nothing to show. The page above should have called notFound() before
  // reaching here, so this is the belt to that braces rather than the primary
  // 404 path — but a section must never crash on empty data.
  if (!service) {
    return (
      <section data-variant={variant} className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-text">Service not found</h1>
          <p className="mt-3 text-text/70">
            This service may have been renamed or removed.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/services" variant="outline">
              View all services
            </Button>
          </div>
        </div>
      </section>
    )
  }

  // long_description is the page-length copy; description is the one-liner used
  // in listings. Fall back so a service with only the short version still reads.
  const body = service.long_description?.trim() || service.description?.trim() || ''
  const paragraphs = body.split(/\n\s*\n/).filter((part) => part.trim() !== '')

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 rounded-md text-sm text-text/60 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {label ?? 'All services'}
        </Link>

        <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            {service.image_url ? (
              <Image
                src={service.image_url}
                // Named after the service because this is the page's subject
                // image, not decoration beside a heading that already says it.
                alt={service.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            ) : (
              <div
                aria-hidden="true"
                className="size-full bg-gradient-to-br from-primary to-secondary"
              />
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              {service.category ? <Badge variant="primary">{service.category}</Badge> : null}
              {service.featured ? <Badge variant="accent">Featured</Badge> : null}
            </div>

            {/* h1, not h2: on /services/[slug] this section is the page's
             *  subject, and the page has no other top-level heading. */}
            <h1 className="mt-3 text-3xl font-bold text-balance text-text sm:text-4xl">
              {service.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              {service.price ? (
                <p className="text-2xl font-semibold text-primary tabular-nums">{service.price}</p>
              ) : null}
              {service.duration ? (
                <p className="flex items-center gap-1.5 text-text/70">
                  <Clock aria-hidden="true" className="size-4" />
                  {service.duration}
                </p>
              ) : null}
            </div>

            {paragraphs.length > 0 ? (
              <div className="mt-6 space-y-4 text-pretty text-text/70">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/booking" size="lg">
                Book this
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Ask a question
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
