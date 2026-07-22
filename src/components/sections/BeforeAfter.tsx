import BeforeAfterSlider from './BeforeAfterSlider'
import type { SectionProps } from '@/types/template'

/**
 * Before / after comparisons. Server Component — only the drag slider itself
 * crosses to the client, in BeforeAfterSlider (CLAUDE.md §6).
 */
export default function BeforeAfter({ data, variant, label }: SectionProps) {
  const { before_afters: pairs } = data

  // Nothing to compare renders nothing — no route depends on this section for a
  // body, so an empty band would just be noise. Same call as About, Stats,
  // Testimonials and Team.
  if (pairs.length === 0) return null

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-2 text-3xl font-bold text-balance text-text sm:text-4xl">
          {label ?? 'Before and after'}
        </h2>
        <p className="mb-8 text-sm text-text/60">
          Drag the handle, or focus it and use the arrow keys.
        </p>

        <ul className="grid gap-8 md:grid-cols-2">
          {pairs.map((item) => (
            <li key={item.id}>
              <BeforeAfterSlider item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
