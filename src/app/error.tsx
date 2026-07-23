'use client'

import Link from 'next/link'
import Button from '@/components/ui/Button'

// Error boundaries must be Client Components. This one is app-wide (root), so it
// renders inside the root layout (brand CSS variables are present) but without
// the (site) Header/Footer — hence the self-contained recovery links. No server
// data is available here; keep it purely presentational plus the reset handler.
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-background px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-balance text-text sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-pretty text-text/70">
        An unexpected error occurred. You can try again, or head back to the homepage.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => reset()} size="lg">
          Try again
        </Button>
        <Link
          href="/"
          className="rounded-md px-2 text-sm text-text/60 underline underline-offset-4 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Return home
        </Link>
      </div>
    </main>
  )
}
