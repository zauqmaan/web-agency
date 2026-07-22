'use client'

// Client Component: count-up needs a scroll observer and an animation frame
// loop. It is the leaf of this branch — AboutSection and Hero either side of it
// stay on the server (CLAUDE.md §6).
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import type { Stat } from '@/types/database'
import type { SectionProps } from '@/types/template'

/* Hydration-safe "are we past the first client render yet" flag — the same
 * primitive Modal.tsx uses, and the load-bearing piece of this component.
 *
 * The rule it enforces: nothing browser-only may influence what is rendered
 * during hydration. useReducedMotion() and useInView() are both browser-only,
 * so anything derived from them has to stay out of the markup until after
 * hydration, or the server HTML and the client's first render disagree.
 *
 * An earlier version of this file wrapped the grid in a <motion.dl> whose
 * `initial` came straight from those hooks. Motion serialised it into the SSR
 * style attribute as opacity:0;transform:translateY(12px), the client hydrated
 * without it, and React threw away the subtree — which detached the node the
 * IntersectionObserver was watching, so the count-up never ran at all. */
const subscribeToNothing = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

/** Fixed locale, not the runtime default. Node's locale and the browser's can
 *  differ, and `toLocaleString()` with no argument would then produce different
 *  strings on server and client — a hydration mismatch on every stat. */
const numberFormatters = new Map<number, Intl.NumberFormat>()

function formatValue(value: number, decimals: number) {
  let formatter = numberFormatters.get(decimals)
  if (!formatter) {
    formatter = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
    numberFormatters.set(decimals, formatter)
  }
  return formatter.format(value)
}

/** Decimal places of the target, so 4.9 counts up as 4.9 and not 4.8571…  */
function decimalPlaces(value: number) {
  if (Number.isInteger(value)) return 0
  return Math.min(2, String(value).split('.')[1]?.length ?? 0)
}

function StatCounter({ stat, active }: { stat: Stat; active: boolean }) {
  const value = Number(stat.value)
  const safeValue = Number.isFinite(value) ? value : 0
  const decimals = decimalPlaces(safeValue)

  /* null until the animation takes over, so the first render — server and
   * client alike — shows the real figure. That keeps the number in the HTML for
   * crawlers and for anyone without JavaScript, and avoids a hydration
   * mismatch. The trade-off is that a stats band already on screen at load
   * jumps to 0 before counting; below the fold, which is where these live, the
   * animation simply starts before you see it. */
  const [animatedValue, setAnimatedValue] = useState<number | null>(null)
  const display = animatedValue ?? safeValue

  useEffect(() => {
    if (!active) return

    const controls = animate(0, safeValue, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      // setState from the animation callback, not synchronously in the effect —
      // this is the "subscribe to an external system" shape React asks for.
      onUpdate: (latest) => setAnimatedValue(latest),
    })

    return () => controls.stop()
  }, [active, safeValue])

  return (
    <div className="text-center">
      <p className="text-4xl font-bold text-primary tabular-nums sm:text-5xl">
        {stat.prefix ?? ''}
        {formatValue(display, decimals)}
        {stat.suffix ?? ''}
      </p>
      <p className="mt-2 text-sm text-text/70 sm:text-base">{stat.label}</p>
    </div>
  )
}

export default function StatsSection({ data, variant, label }: SectionProps) {
  const { stats } = data
  const sectionRef = useRef<HTMLElement>(null)

  const mounted = useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot)
  const reduceMotion = useReducedMotion()

  // once: true — a band that re-counts every time it scrolls past is a
  // distraction, and these are business sites (CLAUDE.md §2, "subtle only").
  const inView = useInView(sectionRef, { once: true, amount: 0.4 })

  // Zero stats renders nothing rather than an empty band. There is no
  // meaningful placeholder for a missing number.
  if (stats.length === 0) return null

  // `mounted` first, so this is false during SSR and during the hydration
  // render no matter what the other two hooks report. Reduced motion then means
  // the final figures immediately: no count-up, no entrance.
  const animationsAllowed = mounted && !reduceMotion

  /* The entrance is CSS, driven by this attribute, rather than a motion
   * component. Absent — which is what the server and the hydration render both
   * emit — the grid is simply visible, so crawlers and anyone without
   * JavaScript get the real figures fully rendered. It only becomes 'hidden'
   * after mount, at which point hiding is safe because JS is definitely running
   * to bring it back. */
  const entrance = animationsAllowed ? (inView ? 'shown' : 'hidden') : undefined

  return (
    <section ref={sectionRef} data-variant={variant} className="bg-text/5">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        {label ? (
          <h2 className="mb-10 text-center text-3xl font-bold text-balance text-text sm:text-4xl">
            {label}
          </h2>
        ) : null}

        <dl
          data-entrance={entrance}
          className="grid grid-cols-2 gap-8 transition-[opacity,transform] duration-500 ease-out data-[entrance=hidden]:translate-y-3 data-[entrance=hidden]:opacity-0 data-[entrance=shown]:translate-y-0 data-[entrance=shown]:opacity-100 motion-reduce:transition-none lg:grid-cols-4"
        >
          {stats.map((stat) => (
            // dt/dd inverted visually: the figure reads first, but the label is
            // the term and the figure its value.
            <div key={stat.id}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <StatCounter stat={stat} active={animationsAllowed && inView} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
