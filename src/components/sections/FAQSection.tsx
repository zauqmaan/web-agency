import Accordion from '@/components/ui/Accordion'
import type { Faq } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * FAQs. Server Component wrapping ui/Accordion, which is the client boundary —
 * the disclosure behaviour, aria-expanded wiring and keyboard handling all live
 * there rather than being written a second time here (CLAUDE.md §6).
 */

/**
 * FAQPage structured data. Google surfaces these as expandable results, which
 * is most of the SEO value of having an FAQ section at all (§8, SEO ≥ 95).
 *
 * JSON.stringify escapes quotes and backslashes but not "</script>", so an
 * answer containing that string would close the tag early and everything after
 * it would parse as HTML. Escaping "<" to < is the standard fix and is
 * still valid JSON.
 */
function faqStructuredData(faqs: Faq[]) {
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  })

  return json.replace(/</g, '\\u003c')
}

export default function FAQSection({ data, variant, label }: SectionProps) {
  const { faqs } = data

  // No questions renders nothing rather than an empty heading — and crucially
  // no structured data either, since an empty FAQPage is worse than none.
  if (faqs.length === 0) return null

  const items = faqs.map((faq) => ({
    title: faq.question,
    // Blank lines become paragraphs, matching how AboutSection treats the
    // description textarea.
    content: (
      <div className="space-y-3">
        {faq.answer
          .split(/\n\s*\n/)
          .filter((part) => part.trim() !== '')
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
      </div>
    ),
  }))

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-12 md:py-20">
        <h2 className="mb-6 text-3xl font-bold text-balance text-text sm:text-4xl">
          {label ?? 'Frequently asked questions'}
        </h2>

        {/* allowMultiple: someone comparing two answers should not have the
         *  first one close when they open the second. */}
        <Accordion items={items} allowMultiple />
      </div>

      {/* The only dangerouslySetInnerHTML in the codebase, and it carries
       *  JSON we serialised ourselves — not client-supplied markup. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqStructuredData(faqs) }}
      />
    </section>
  )
}
