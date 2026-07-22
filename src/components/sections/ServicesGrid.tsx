import Image from 'next/image'
import Link from 'next/link'
import { Clock } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import type { Service } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * Services listing. Server Component, following the pattern set by Hero:
 * four props, brand utilities rather than the `colors` object, explicit `sizes`
 * on every image, and an unknown variant falling through to a sensible default.
 *
 * Variants:
 *   menu-grid     — name and description left, price right. Grouped by category.
 *                   A restaurant menu or a law firm's practice areas.
 *   cards         — image cards. The default.
 *   pricing-cards — price and duration are the headline, image dropped.
 */

function serviceHref(service: Service) {
  return `/services/${service.slug}`
}

/** Groups by category, preserving first-appearance order — the rows arrive
 *  ordered by sort_order, so the client's own ordering survives. Uncategorised
 *  services collect under a null key and render first, without a heading. */
function groupByCategory(services: Service[]) {
  const groups = new Map<string | null, Service[]>()

  for (const service of services) {
    const key = service.category?.trim() || null
    const existing = groups.get(key)
    if (existing) {
      existing.push(service)
    } else {
      groups.set(key, [service])
    }
  }

  // Null group first if present, then categories in the order they appeared.
  return [...groups.entries()].sort(([a], [b]) => {
    if (a === b) return 0
    if (a === null) return -1
    if (b === null) return 1
    return 0
  })
}

function ServiceImage({ service, sizes }: { service: Service; sizes: string }) {
  if (!service.image_url) {
    // A brand gradient rather than an empty box or a broken-image icon, so a
    // service with no photo still looks deliberate.
    return (
      <div aria-hidden="true" className="size-full bg-gradient-to-br from-primary to-secondary" />
    )
  }

  return (
    <Image
      src={service.image_url}
      // The title already labels the link this image sits inside, so repeating
      // it here would make a screen reader announce the name twice.
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-300 group-hover:scale-105"
    />
  )
}

/** h4 inside a category group (which owns the h3), h3 when the group has no
 *  heading — so the outline nests properly either way and never skips a level. */
function MenuRow({ service, titleAs }: { service: Service; titleAs: 'h3' | 'h4' }) {
  const Title = titleAs

  return (
    <li>
      <Link
        href={serviceHref(service)}
        className="group flex items-baseline gap-4 rounded-md py-3 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <div className="min-w-0 flex-1">
          <Title className="font-medium text-text transition group-hover:text-primary">
            {service.title}
            {service.featured ? (
              <Badge variant="accent" className="ml-2 align-middle">
                Chef&rsquo;s pick
              </Badge>
            ) : null}
          </Title>
          {service.description ? (
            <p className="mt-1 text-sm text-pretty text-text/60">{service.description}</p>
          ) : null}
        </div>

        {/* Dotted leader between name and price — the thing that makes a list of
         *  rows read as a menu. Decorative, so it is hidden from assistive tech. */}
        <span aria-hidden="true" className="hidden flex-1 border-b border-dotted border-text/25 sm:block" />

        {service.price ? (
          <span className="shrink-0 font-medium text-text tabular-nums">{service.price}</span>
        ) : null}
      </Link>
    </li>
  )
}

function ServiceCard({ service, showImage }: { service: Service; showImage: boolean }) {
  return (
    <Card as="li" variant="bordered" padding="none" interactive className="group flex flex-col">
      <Link
        href={serviceHref(service)}
        className="flex h-full flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {showImage ? (
          <div className="relative aspect-[3/2] w-full overflow-hidden">
            <ServiceImage
              service={service}
              // Three across at lg, two at sm, one below.
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          </div>
        ) : null}

        <div className="flex flex-1 flex-col p-5">
          {service.category ? (
            <p className="mb-2 text-xs font-medium tracking-wide text-primary uppercase">
              {service.category}
            </p>
          ) : null}

          <h3 className="text-lg font-semibold text-text transition group-hover:text-primary">
            {service.title}
          </h3>

          {service.description ? (
            <p className="mt-2 text-sm text-pretty text-text/70">{service.description}</p>
          ) : null}

          {/* mt-auto pins the price row to the bottom so cards of differing
           *  description lengths still line up. */}
          <div className="mt-auto flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-4">
            {service.price ? (
              <span
                className={cn(
                  'font-semibold text-text tabular-nums',
                  !showImage && 'text-2xl text-primary'
                )}
              >
                {service.price}
              </span>
            ) : null}

            {service.duration ? (
              <span className="flex items-center gap-1.5 text-sm text-text/60">
                <Clock aria-hidden="true" className="size-4" />
                {service.duration}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </Card>
  )
}

export default function ServicesGrid({ data, variant, label }: SectionProps) {
  const { services } = data
  const heading = label ?? 'Services'

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="text-3xl font-bold text-balance text-text sm:text-4xl">{heading}</h2>

        {/* Zero services renders a short, dignified line rather than nothing.
         *  This component also backs the /services page, where returning null
         *  would leave a completely blank page (CLAUDE.md §6). */}
        {services.length === 0 ? (
          <p className="mt-4 text-text/60">
            Nothing listed here just yet — please get in touch and we will talk you through
            what we offer.
          </p>
        ) : variant === 'menu-grid' ? (
          <div className="mt-8 space-y-10">
            {groupByCategory(services).map(([category, items]) => (
              <div key={category ?? '__uncategorised'}>
                {category ? (
                  <h3 className="mb-2 text-sm font-semibold tracking-wide text-primary uppercase">
                    {category}
                  </h3>
                ) : null}
                <ul className="divide-y divide-text/10">
                  {items.map((service) => (
                    <MenuRow key={service.id} service={service} titleAs={category ? 'h4' : 'h3'} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                // pricing-cards drops the photo so price and duration carry the
                // card; everything else (including an unknown variant) shows it.
                showImage={variant !== 'pricing-cards'}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
