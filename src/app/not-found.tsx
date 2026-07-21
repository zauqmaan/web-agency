import Link from 'next/link'

// Root not-found handles ALL unmatched URLs app-wide (Next 16 file convention).
// Must stay at src/app/ — a copy inside (site)/ would only catch notFound()
// calls within that segment. TODO: style with the active template's branding.
export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <Link href="/">Return home</Link>
    </main>
  )
}
