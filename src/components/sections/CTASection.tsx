import { Phone } from 'lucide-react'
import Button from '@/components/ui/Button'
import type { SectionProps } from '@/types/template'

/**
 * Closing call to action. Server Component, following the pattern set by Hero.
 *
 * Variants differ in framing and destination, not layout:
 *   reservation   — table booking. Leads with the phone number, because that is
 *                   still how most restaurant bookings actually happen.
 *   booking       — appointment booking. Leads with the booking form.
 *   consultation  — for a template with booking disabled (forms.booking.enabled
 *                   === false): points at the contact form instead of /booking,
 *                   which would otherwise 404 or show the "not available"
 *                   fallback (see BookingForm.tsx).
 *   quote         — same booking-disabled shape as consultation, framed as a
 *                   project quote request (construction, trades) rather than
 *                   a legal consultation.
 *
 * The band is bg-primary with white text, the pairing auditPalette() checks as
 * "white on primary" — so a palette that passes the dashboard contrast warning
 * is readable here by construction (src/lib/colors.ts).
 */

interface VariantCopy {
  heading: string
  body: string
  actionLabel: string
  actionHref: string
}

const variantCopy: Record<'reservation' | 'booking' | 'consultation' | 'quote', VariantCopy> = {
  reservation: {
    heading: 'Reserve a table',
    body: 'We take bookings up to three months ahead, and hold a few seats back for walk-ins every night.',
    actionLabel: 'Book a table',
    actionHref: '/booking',
  },
  booking: {
    heading: 'Book an appointment',
    body: 'Pick a time that suits you and we will confirm by email.',
    actionLabel: 'Book now',
    actionHref: '/booking',
  },
  consultation: {
    heading: 'Schedule a free consultation',
    body: 'Tell us what happened and we will let you know how we can help — consultations are free and confidential.',
    actionLabel: 'Get a free consultation',
    actionHref: '/contact',
  },
  quote: {
    heading: 'Get a free quote',
    body: 'Tell us about your project and we will get back to you with a written estimate, usually within one business day.',
    actionLabel: 'Get a free quote',
    actionHref: '/contact',
  },
}

export default function CTASection({ data, variant, label }: SectionProps) {
  const { business } = data

  // Unknown variants fall through to 'booking' — a typo in a template config
  // should degrade, not blank the section.
  const copy =
    variant === 'reservation'
      ? variantCopy.reservation
      : variant === 'consultation'
        ? variantCopy.consultation
        : variant === 'quote'
          ? variantCopy.quote
          : variantCopy.booking
  const heading = label ?? copy.heading

  const phone = business?.phone?.trim()
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null

  // The reservation variant puts the phone first; booking keeps the form first.
  const phoneIsPrimary = variant === 'reservation' && Boolean(phoneHref)

  return (
    <section data-variant={variant} className="bg-primary text-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-14 text-center md:py-20">
        <div>
          <h2 className="text-3xl font-bold text-balance sm:text-4xl">{heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-white/85">{copy.body}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {phoneIsPrimary && phoneHref ? (
            <>
              {/* On the primary band the filled variant would be primary-on-
               *  primary, so both buttons are restyled for this background:
               *  white fill for the lead action, white outline for the other. */}
              <Button
                href={phoneHref}
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                <Phone aria-hidden="true" className="size-4" />
                {phone}
              </Button>
              <Button
                href={copy.actionHref}
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                {copy.actionLabel}
              </Button>
            </>
          ) : (
            <>
              <Button
                href={copy.actionHref}
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                {copy.actionLabel}
              </Button>
              {phoneHref ? (
                <Button
                  href={phoneHref}
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-primary"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {phone}
                </Button>
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
