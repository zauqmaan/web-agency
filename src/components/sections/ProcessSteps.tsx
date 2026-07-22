import type { SectionProps } from '@/types/template'

/**
 * Numbered "how it works" steps. Server Component.
 *
 * Horizontal on desktop, vertical on mobile — one ordered list, re-laid-out by
 * flex direction rather than two markup trees, so the reading order and the
 * numbering stay identical at every width.
 */
export default function ProcessSteps({ data, variant, label }: SectionProps) {
  const { process_steps: steps } = data

  if (steps.length === 0) return null

  return (
    <section data-variant={variant} className="bg-text/5">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-10 text-3xl font-bold text-balance text-text sm:text-4xl">
          {label ?? 'How it works'}
        </h2>

        {/* An <ol>, not a <ul>: the order is the meaning here, and the numbers
         *  below are presentational duplicates of what the list already is. */}
        <ol className="flex flex-col gap-8 md:flex-row md:gap-6">
          {steps.map((step, index) => (
            <li key={step.id} className="relative flex flex-1 gap-4 md:flex-col md:gap-4">
              {/* The connector between steps: a vertical rule on mobile running
               *  down from the numeral, a horizontal one on desktop. Hidden on
               *  the last step, and decorative throughout. */}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-12 left-5 h-[calc(100%+1rem)] w-px bg-text/15 md:top-5 md:left-12 md:h-px md:w-[calc(100%-2rem)]"
                />
              ) : null}

              <span
                aria-hidden="true"
                className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white tabular-nums"
              >
                {index + 1}
              </span>

              <div className="min-w-0">
                <h3 className="font-semibold text-text">{step.title}</h3>
                {step.description ? (
                  <p className="mt-1.5 text-sm text-pretty text-text/70">{step.description}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
