import Link from 'next/link'
import Button from '@/components/ui/Button'
import { getActiveTemplate } from '@/templates'

// Root not-found handles ALL unmatched URLs app-wide (Next 16 file convention).
// Must stay at src/app/ — a copy inside (site)/ would only catch notFound()
// calls within that segment. It renders inside the root layout (brand CSS
// variables are injected there), but outside the (site) group, so it has no
// Header/Footer of its own — hence the self-contained links back into the site.
export default function NotFound() {
  const template = getActiveTemplate()
  // A handful of primary destinations to recover to, minus the CTA (which points
  // at a form, not a place to land after a wrong turn).
  const links = template.navigation.filter((item) => !item.highlight).slice(0, 5)

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-background px-4 py-16 text-center">
      <p className="text-6xl font-bold text-primary sm:text-7xl">404</p>
      <h1 className="mt-4 text-2xl font-bold text-balance text-text sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-pretty text-text/70">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>

      <div className="mt-8">
        <Button href="/" size="lg">
          Return home
        </Button>
      </div>

      {links.length > 0 ? (
        <nav aria-label="Site pages" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md text-sm text-text/60 underline underline-offset-4 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </main>
  )
}
