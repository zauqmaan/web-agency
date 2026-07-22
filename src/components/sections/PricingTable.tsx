import Link from 'next/link'
import { Check, Clock } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { SectionProps } from '@/types/template'

/**
 * Pricing tiers. Server Component.
 *
 * Deliberately has no table of its own: it renders `services`, which already
 * carry price, duration, description and the featured flag. A separate pricing
 * table would mean a client maintaining the same prices in two places and
 * eventually disagreeing with itself.
 *
 * `featured` marks the highlighted tier — the one most businesses want pushed.
 *
 * Distinct from ServicesGrid's 'pricing-cards' variant: that is a listing of
 * everything on offer, this is a small set of tiers laid out for comparison.
 */
export default function PricingTable({ data, variant, label }: SectionProps) {
  const { services } = data

  // Only services with a price belong in a pricing comparison — a tier with a
  // blank price column reads as an error.
  const tiers = services.filter((service) => service.price?.trim())

  if (tiers.length === 0) {
    return (
      <section data-variant={variant} className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
          <h2 className="text-3xl font-bold text-balance text-text sm:text-4xl">
            {label ?? 'Pricing'}
          </h2>
          <p className="mt-4 text-text/60">
            Prices depend on the job — get in touch and we will quote you properly.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section data-variant={variant} className="bg-text/5">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-10 text-center text-3xl font-bold text-balance text-text sm:text-4xl">
          {label ?? 'Pricing'}
        </h2>

        <ul
          className={cn(
            'mx-auto grid items-start gap-6',
            tiers.length === 1 && 'max-w-md',
            tiers.length === 2 && 'max-w-3xl sm:grid-cols-2',
            tiers.length >= 3 && 'sm:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {tiers.map((tier) => {
            const highlighted = Boolean(tier.featured)

            return (
              <li
                key={tier.id}
                className={cn(
                  'flex h-full flex-col rounded-xl bg-background p-6',
                  highlighted
                    ? // Ring rather than a scale transform: enlarging one card
                      // pushes the others out of alignment on small screens.
                      'ring-2 ring-primary'
                    : 'border border-text/15'
                )}
              >
                {highlighted ? (
                  <Badge variant="primary" size="md" className="mb-3 self-start">
                    Most popular
                  </Badge>
                ) : null}

                <h3 className="text-lg font-semibold text-text">{tier.title}</h3>

                <p className="mt-3 text-3xl font-bold text-primary tabular-nums">{tier.price}</p>

                {tier.duration ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-text/60">
                    <Clock aria-hidden="true" className="size-4" />
                    {tier.duration}
                  </p>
                ) : null}

                {tier.description ? (
                  <p className="mt-4 text-sm text-pretty text-text/70">{tier.description}</p>
                ) : null}

                {tier.category ? (
                  <p className="mt-4 flex items-start gap-2 text-sm text-text/70">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    {tier.category}
                  </p>
                ) : null}

                {/* mt-auto pins the actions to the bottom so tiers with
                 *  differing description lengths still line up. */}
                <div className="mt-auto pt-6">
                  <Button href="/booking" fullWidth variant={highlighted ? 'primary' : 'outline'}>
                    Book this
                  </Button>
                  <Link
                    href={`/services/${tier.slug}`}
                    className="mt-3 block text-center text-sm text-text/60 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Full details
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
