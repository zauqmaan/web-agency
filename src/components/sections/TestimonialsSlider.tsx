import Image from 'next/image'
import { Star } from 'lucide-react'
import Card from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import TestimonialCarousel from './TestimonialCarousel'
import type { Testimonial } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * Testimonials. Server Component, following the pattern set by Hero.
 *
 * Variants:
 *   slider — auto-advancing carousel, pause on hover/focus, swipe, arrow keys.
 *            The mechanics live in TestimonialCarousel; the cards below are
 *            still server-rendered and passed to it as children, so only the
 *            slider logic reaches the client bundle (CLAUDE.md §6).
 *   cards  — static grid. The default, and entirely server-rendered.
 */

const MAX_RATING = 5

function StarRating({ rating }: { rating: number }) {
  // Clamped because `rating` is a nullable INTEGER with only a CHECK
  // constraint behind it — a bad dashboard write should not render 40 stars.
  const filled = Math.max(0, Math.min(MAX_RATING, Math.round(rating)))

  return (
    // One label for the whole row: five separate star icons would otherwise be
    // announced individually, or not at all.
    <p className="flex items-center gap-0.5" aria-label={`Rated ${filled} out of ${MAX_RATING}`}>
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={cn(
            'size-4',
            index < filled ? 'fill-accent text-accent' : 'fill-text/15 text-text/15'
          )}
        />
      ))}
    </p>
  )
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card variant="bordered" padding="md" className="flex h-full flex-col">
      {testimonial.rating !== null ? <StarRating rating={testimonial.rating} /> : null}

      <blockquote className="mt-3 flex-1">
        <p className="text-pretty text-text/80">{testimonial.text}</p>
      </blockquote>

      {/* mt-auto keeps the attribution on the baseline across cards of
       *  differing quote lengths. */}
      <figcaption className="mt-5 flex items-center gap-3">
        {testimonial.image_url ? (
          <span className="relative block size-11 shrink-0 overflow-hidden rounded-full">
            <Image
              src={testimonial.image_url}
              // The name sits directly beside it; naming the image too would
              // have a screen reader read the person twice.
              alt=""
              fill
              sizes="44px"
              className="object-cover"
            />
          </span>
        ) : (
          // Initial rather than a generic avatar icon — a row of identical
          // silhouettes reads as broken, a letter reads as deliberate.
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary"
          >
            {testimonial.name.trim().charAt(0).toUpperCase()}
          </span>
        )}

        <span className="min-w-0">
          <span className="block font-medium text-text">{testimonial.name}</span>
          {testimonial.service ? (
            <span className="block text-sm text-text/60">{testimonial.service}</span>
          ) : null}
        </span>
      </figcaption>
    </Card>
  )
}

export default function TestimonialsSlider({ data, variant, label }: SectionProps) {
  const { testimonials } = data
  const heading = label ?? 'What our customers say'

  // Nothing to quote renders nothing at all. Unlike ServicesGrid there is no
  // /testimonials page depending on this component for a body, so an empty
  // band would be noise on the homepage — same call as AboutSection and
  // StatsSection (CLAUDE.md §6).
  if (testimonials.length === 0) return null

  const isSlider = variant === 'slider'

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-8 text-3xl font-bold text-balance text-text sm:text-4xl">{heading}</h2>

        {isSlider ? (
          <TestimonialCarousel label={heading}>
            {testimonials.map((testimonial) => (
              // Padding on the slide, not the card, so the card's border does
              // not sit flush against the overflow clip.
              <figure key={testimonial.id} className="mx-auto max-w-2xl px-1">
                <TestimonialCard testimonial={testimonial} />
              </figure>
            ))}
          </TestimonialCarousel>
        ) : (
          // 'cards' and anything unrecognised.
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <li key={testimonial.id}>
                <figure className="h-full">
                  <TestimonialCard testimonial={testimonial} />
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
