import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'

// Privacy and terms are universal legal pages — every deployment has them, so
// they are deliberately NOT gated on the template's `pages` array (unlike the
// content pages). The Footer links to both on every page.

export async function generateMetadata(): Promise<Metadata> {
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  return buildPageMetadata({
    title: `Privacy Policy | ${name}`,
    description: `How ${name} collects, uses, and protects your personal information.`,
    path: '/privacy',
    seo,
    business,
  })
}

export default async function PrivacyPage() {
  const business = await getBusinessProfile()
  const name = business?.name?.trim() || '[BUSINESS NAME]'
  const contactEmail = business?.email?.trim() || '[CONTACT EMAIL]'

  return (
    <>
    <section className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h1 className="text-3xl font-bold text-balance text-text sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-text/60">Last updated: [EFFECTIVE DATE]</p>

        {/* A visible reminder that this is boilerplate. Legal copy has to be
         *  reviewed for the business and its jurisdiction before it goes live. */}
        <div className="mt-6 rounded-lg border border-accent/40 bg-accent/5 p-4 text-sm text-text/70">
          <strong className="text-text">Template notice —</strong> this is a generic starting
          point. Replace every bracketed placeholder and have the final text reviewed by
          qualified legal counsel before publishing.
        </div>

        <div className="mt-8 space-y-8 text-pretty text-text/70">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">1. Introduction</h2>
            <p>
              This Privacy Policy explains how {name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;) collects, uses, and safeguards your information when you visit our
              website or use our services. By using our website, you agree to the practices
              described here.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">2. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>
                <strong className="text-text">Contact details</strong> you provide through our
                forms — such as your name, email address, phone number, and any message you send.
              </li>
              <li>
                <strong className="text-text">Booking details</strong> where applicable, such as
                requested dates, times, and party size.
              </li>
              <li>
                <strong className="text-text">Technical data</strong> collected automatically,
                such as your IP address (stored only in hashed form), browser type, and pages
                visited. [ADJUST TO MATCH YOUR ANALYTICS SETUP]
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>Respond to your enquiries and fulfil booking requests;</li>
              <li>Provide, maintain, and improve our services;</li>
              <li>Send you information you have requested or that relates to your enquiry;</li>
              <li>Protect against fraudulent or abusive use of our forms.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">4. How We Share Your Information</h2>
            <p>
              We do not sell your personal information. We may share it with service providers who
              help us operate our website and communicate with you — for example email delivery and
              hosting providers. [LIST THIRD-PARTY PROCESSORS, e.g. hosting, email, analytics]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">5. Data Retention</h2>
            <p>
              We keep your personal information only for as long as necessary to fulfil the purposes
              described in this policy, unless a longer retention period is required by law.
              [SPECIFY DATA RETENTION PERIOD]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">6. Your Rights</h2>
            <p>
              Depending on your location, you may have the right to access, correct, or delete the
              personal information we hold about you, and to object to or restrict certain
              processing. To exercise any of these rights, contact us using the details below.
              [ADJUST TO YOUR APPLICABLE LAW — e.g. GDPR, CCPA]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">7. Cookies</h2>
            <p>
              Our website may use cookies and similar technologies to operate correctly and to
              understand how the site is used. You can control cookies through your browser
              settings. [DESCRIBE COOKIES USED, OR LINK TO A COOKIE POLICY]
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on
              this page with an updated effective date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-text">9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or how we handle your information,
              please contact {name} at{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="text-primary underline underline-offset-2 hover:no-underline"
              >
                {contactEmail}
              </a>
              . [ADD POSTAL ADDRESS / DATA CONTROLLER DETAILS IF REQUIRED]
            </p>
          </section>
        </div>
      </div>
    </section>
    <JsonLd
      data={buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy' },
      ])}
    />
    </>
  )
}
