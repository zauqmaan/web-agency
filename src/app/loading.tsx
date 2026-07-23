import Loader from '@/components/ui/Loader'

// App-wide loading UI, shown while a route segment streams in. Renders inside the
// root layout (brand CSS variables are present); the spinner inherits the brand
// text colour via currentColor, so it needs no token of its own.
export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center bg-background text-primary"
      aria-busy="true"
    >
      <Loader size="lg" label="Loading" />
    </div>
  )
}
