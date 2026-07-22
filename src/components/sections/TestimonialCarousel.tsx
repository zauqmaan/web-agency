'use client'

import { Children, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

/* Internal to TestimonialsSlider — the slider mechanics only.
 *
 * Slides arrive as server-rendered children, so the card markup never enters
 * the client bundle; this component only moves them. Same arrangement as
 * Header/HeaderShell.
 *
 * Hydration rule, learned the hard way in StatsSection: nothing browser-only
 * may influence the first render. `index` and `paused` are plain useState, so
 * the server and the hydration render agree exactly. Everything derived from
 * useReducedMotion() is gated behind `mounted`, and the reduced-motion styling
 * is done in CSS (motion-reduce:) where React never sees it. */
const subscribeToNothing = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

const AUTO_ADVANCE_MS = 6000
/** Horizontal travel before a drag counts as a swipe rather than a tap. */
const SWIPE_THRESHOLD_PX = 50

export interface TestimonialCarouselProps {
  /** Accessible name for the carousel region. */
  label: string
  children: React.ReactNode
}

export default function TestimonialCarousel({ label, children }: TestimonialCarouselProps) {
  const slides = Children.toArray(children)
  const count = slides.length

  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  /** Hover or keyboard focus anywhere inside — auto-advance yields while a
   *  visitor is actually reading or tabbing through. */
  const [interacting, setInteracting] = useState(false)

  const mounted = useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot)
  const reduceMotion = useReducedMotion()
  const dragStartX = useRef<number | null>(null)

  const isAutoPlaying = mounted && !reduceMotion && !paused && !interacting && count > 1

  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      // setState from a timer callback, not synchronously in the effect body.
      setIndex((current) => (current + 1) % count)
    }, AUTO_ADVANCE_MS)

    return () => clearInterval(timer)
  }, [isAutoPlaying, count])

  function goTo(next: number) {
    setIndex(((next % count) + count) % count)
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(index - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(index + 1)
    }
  }

  function handlePointerDown(event: React.PointerEvent) {
    // Mouse drags are not swipes — those users have the arrow buttons.
    if (event.pointerType === 'mouse') return
    dragStartX.current = event.clientX
  }

  function handlePointerUp(event: React.PointerEvent) {
    const start = dragStartX.current
    dragStartX.current = null
    if (start === null) return

    const travelled = event.clientX - start
    if (Math.abs(travelled) < SWIPE_THRESHOLD_PX) return

    goTo(travelled < 0 ? index + 1 : index - 1)
  }

  // A single testimonial needs no controls, no swiping and no timer.
  if (count <= 1) return <div>{slides}</div>

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      // Capture phase: focus/blur do not bubble, so this is how the whole
      // subtree's focus is observed without a focusin listener.
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={() => setInteracting(false)}
    >
      <div className="overflow-hidden">
        <div
          // aria-live is off while slides advance on their own — announcing
          // every rotation would talk over whatever the user is doing. Once
          // they take control it becomes polite. Server-render is 'polite'
          // because `mounted` is false there, which is also the correct
          // no-JavaScript value.
          aria-live={isAutoPlaying ? 'off' : 'polite'}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null
          }}
          className="flex touch-pan-y transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, slideIndex) => (
            <div
              key={slideIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} of ${count}`}
              // inert keeps off-screen slides out of the tab order and the
              // accessibility tree — without it, Tab walks into cards nobody
              // can see.
              inert={slideIndex !== index}
              className="w-full shrink-0"
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous testimonial"
          className="inline-flex size-10 items-center justify-center rounded-full border border-text/20 text-text transition hover:bg-text/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>

        <ul className="flex items-center gap-1.5">
          {slides.map((_, dotIndex) => (
            <li key={dotIndex}>
              <button
                type="button"
                onClick={() => goTo(dotIndex)}
                aria-label={`Go to testimonial ${dotIndex + 1}`}
                aria-current={dotIndex === index ? 'true' : undefined}
                className={cn(
                  'block size-2.5 rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                  dotIndex === index ? 'bg-primary' : 'bg-text/25 hover:bg-text/40'
                )}
              />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next testimonial"
          className="inline-flex size-10 items-center justify-center rounded-full border border-text/20 text-text transition hover:bg-text/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>

        {/* WCAG 2.2.2: content that moves automatically for more than five
         *  seconds needs an explicit pause control — hovering is not a
         *  mechanism a keyboard or touch user can rely on. Hidden under
         *  prefers-reduced-motion in CSS, where nothing auto-advances anyway,
         *  so React never renders a different tree than the server did. */}
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? 'Resume testimonials' : 'Pause testimonials'}
          className="ml-1 inline-flex size-10 items-center justify-center rounded-full border border-text/20 text-text transition hover:bg-text/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:hidden"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-4" />
          ) : (
            <Pause aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
    </div>
  )
}
