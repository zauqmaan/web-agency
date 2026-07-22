'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { MoveHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BeforeAfter } from '@/types/database'

/* Internal to BeforeAfter — one drag-to-compare pair.
 *
 * Two input paths onto one piece of state:
 *   pointer  — pointerdown/move/up on the frame, with pointer capture so a drag
 *              that leaves the element still tracks.
 *   keyboard — a screen-reader-only <input type="range">. Rebuilding arrow-key
 *              handling, Home/End, page steps and a value announcement on a div
 *              would be strictly worse than the control the platform already
 *              ships; this way the component is operable and announced without
 *              any of that being reimplemented.
 *
 * Hydration: `position` is plain useState(50), identical on server and client.
 * Nothing browser-only reaches the first render (the lesson from StatsSection). */

const START_POSITION = 50

export default function BeforeAfterSlider({ item }: { item: BeforeAfter }) {
  const [position, setPosition] = useState(START_POSITION)
  /* Focus is tracked in state rather than with Tailwind's peer-focus-visible.
   * peer-* compiles to a sibling combinator, so it can only style elements that
   * come *after* the peer and are siblings of it — the divider precedes the
   * input here, and the grip is nested inside the divider. Both would have
   * silently produced no styling, which for a focus indicator means an
   * invisible one. */
  const [focused, setFocused] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)

  function positionFromClientX(clientX: number) {
    const frame = frameRef.current
    if (!frame) return null

    const { left, width } = frame.getBoundingClientRect()
    if (width === 0) return null

    const ratio = (clientX - left) / width
    return Math.max(0, Math.min(100, ratio * 100))
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = true
    // Capture keeps events coming to this element even if the pointer leaves it
    // mid-drag — without it, dragging past the edge silently stops tracking.
    event.currentTarget.setPointerCapture(event.pointerId)

    const next = positionFromClientX(event.clientX)
    if (next !== null) setPosition(next)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return
    const next = positionFromClientX(event.clientX)
    if (next !== null) setPosition(next)
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const beforeAlt = item.title ? `${item.title} — before` : 'Before'
  const afterAlt = item.title ? `${item.title} — after` : 'After'

  return (
    <figure>
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        // touch-pan-y lets a vertical swipe still scroll the page; without it
        // the frame swallows the gesture and the page feels stuck.
        className="relative aspect-[3/2] w-full touch-pan-y overflow-hidden rounded-xl select-none"
      >
        <Image
          src={item.before_image_url}
          alt={beforeAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          loading="lazy"
          className="object-cover"
          draggable={false}
        />

        {/* The after image sits on top, clipped from the left. inset() takes
         *  the distance in from each edge, so the clip is the slider position. */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <Image
            src={item.after_image_url}
            alt={afterAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            loading="lazy"
            className="object-cover"
            draggable={false}
          />
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(position)}
          onChange={(event) => setPosition(Number(event.target.value))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label={
            item.title
              ? `${item.title}: reveal before and after`
              : 'Reveal before and after'
          }
          aria-valuetext={`${Math.round(position)}% of the after image hidden`}
          // sr-only rather than a transparent overlay: an overlay covering the
          // frame would intercept the pointer drag handled above.
          className="sr-only"
        />

        {/* Divider and grip. Decorative — the range input is the control, so
         *  this is neither announced nor focusable itself. */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-y-0 z-10 w-0.5 shadow-[0_0_0_1px_rgba(0,0,0,0.25)]',
            focused ? 'bg-primary' : 'bg-white'
          )}
          style={{ left: `${position}%` }}
        >
          <span
            className={cn(
              'absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-secondary shadow-md',
              focused && 'ring-2 ring-primary ring-offset-2'
            )}
          >
            <MoveHorizontal className="size-5" />
          </span>
        </div>
      </div>

      {item.title || item.description ? (
        <figcaption className="mt-4">
          {item.title ? <h3 className="font-semibold text-text">{item.title}</h3> : null}
          {item.description ? (
            <p className="mt-1 text-sm text-pretty text-text/70">{item.description}</p>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
