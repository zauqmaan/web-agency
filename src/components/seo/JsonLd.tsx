/**
 * Renders one <script type="application/ld+json"> tag from a pre-serialised,
 * pre-escaped JSON-LD string — always the output of one of the build*JsonLd
 * functions in src/lib/seo.ts, never unescaped/unsanitised input. Same trust
 * boundary FAQSection.tsx's inline version already relies on.
 */
export default function JsonLd({ data }: { data: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />
}
