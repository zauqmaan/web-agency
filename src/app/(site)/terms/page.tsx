import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'

// Universal legal page — not gated on the template's `pages` array. See privacy.

export async function generateMetadata(): Promise<Metadata> {
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  return buildPageMetadata({
    title: `Terms of Service | ${name}`,
    description: `The terms and conditions governing your use of ${name}'s website and services.`,
    path: '/terms',
    seo,
    business,
  })
}

export default async function TermsPage() {
  const business = await getBusinessProfile()
  const name = business?.name?.trim() || '[BUSINESS NAME]'
  const contactEmail = business?.email?.trim() || '[CONTACT EMAIL]'

  return (
    <>
    <section className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h1 className="text-3xl font-bold text-balance text-text sm:text-4xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-text/60">Last updated: [EFFECTIVE DATE]</p>

        <div className="mt-6 rounded-lg border border-accent/40 bg-accent/5 p-4 text-sm text-text/70">
          <strong className="text-text">Template notice —</strong> this is a generic starting
          point. Replace every bracketed placeholder and have the final text reviewed by
          qualified legal counsel before publishing.
        </div>

        <div className="mt-8 space-y-8 text-pretty text-text/70">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">1. Agreement to Terms</h2>
            <p>
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the
              website and services provided by {name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;). By accessing or using our website, you agree to be bound by these
              Terms. If you do not agree, please do not use our website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">2. Use of Our Services</h2>
            <p>
              You agree to use our website and services only for lawful purposes and in a way that
              does not infringe the rights of, restrict, or inhibit anyone else&rsquo;s use of the
              site. You are responsible for ensuring that any information you provide to us is
              accurate and current.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">3. Bookings and Enquiries</h2>
            <p>
              Submitting a booking request or enquiry does not constitute a confirmed booking. All
              requests are subject to availability and confirmation by {name}. [DESCRIBE YOUR
              BOOKING, DEPOSIT, AND CANCELLATION POLICY]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">4. Pricing and Payment</h2>
            <p>
              Prices shown on our website are provided for general guidance and may change without
              notice. [DESCRIBE PAYMENT TERMS, TAXES, AND REFUND POLICY, IF APPLICABLE]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">5. Intellectual Property</h2>
            <p>
              All content on this website — including text, graphics, logos, and images — is the
              property of {name} or its licensors and is protected by applicable intellectual
              property laws. You may not reproduce or redistribute it without our prior written
              permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">6. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the
              content or practices of those sites and encourage you to review their terms and
              policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">7. Disclaimer of Warranties</h2>
            <p>
              Our website and services are provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis without warranties of any kind, whether express or implied, to
              the fullest extent permitted by law. [ADJUST TO YOUR JURISDICTION]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, {name} shall not be liable for any indirect,
              incidental, or consequential damages arising out of your use of, or inability to use,
              our website or services. [ADJUST TO YOUR JURISDICTION]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">9. Governing Law</h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of [JURISDICTION
              / GOVERNING LAW], and any disputes will be subject to the exclusive jurisdiction of
              the courts of that location.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">10. Changes to These Terms</h2>
            <p>
              We may revise these Terms from time to time. The version posted on this page with the
              most recent effective date applies to your use of the website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">11. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact {name} at{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="text-primary underline underline-offset-2 hover:no-underline"
              >
                {contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
    <JsonLd
      data={buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Terms of Service', path: '/terms' },
      ])}
    />
    </>
  )
}
