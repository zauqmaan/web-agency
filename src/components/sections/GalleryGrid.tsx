'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { cn } from '@/lib/utils'
import type { GalleryItem } from '@/types/database'

/* Internal to Gallery — the thumbnails and the lightbox.
 *
 * Unlike TestimonialCarousel, this takes the rows rather than server-rendered
 * children: every thumbnail needs its own click handler *and* the lightbox needs
 * the full-size source and alt text for whichever one was opened. Passing
 * children would mean shipping the same data twice.
 *
 * The lightbox is <Modal variant="lightbox" />, so Escape, the focus trap,
 * scroll lock and focus restoration are the same implementation the rest of the
 * app uses rather than a third copy. */

export type GalleryVariant = 'masonry' | 'grid'

export interface GalleryGridProps {
  items: GalleryItem[]
  variant: GalleryVariant
}

/* Deterministic tile shapes for the masonry variant.
 *
 * This is a staggered grid, not true aspect-ratio masonry: the gallery table
 * stores no width/height, so the real ratio of an image is unknown until it
 * loads. Reserving a fixed box per tile and cropping with object-cover keeps
 * cumulative layout shift at zero, which the Lighthouse ≥90 bar in §8 depends
 * on. True masonry would need width/height columns populated at upload time. */
const masonrySpans = ['row-span-2', 'row-span-3', 'row-span-2', 'row-span-4', 'row-span-3']

export default function GalleryGrid({ items, variant }: GalleryGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const isOpen = openIndex !== null
  const count = items.length

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null) return current
        return ((current + delta) % count + count) % count
      })
    },
    [count]
  )

  // Arrow keys while the lightbox is open. Modal owns Escape and Tab; this only
  // adds the two keys it knows nothing about.
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, step])

  const active = openIndex === null ? null : items[openIndex]

  return (
    <>
      <ul
        className={cn(
          'grid gap-3',
          variant === 'masonry'
            ? // auto-rows + row-span is what staggers the tiles; without the
              // explicit small row height the spans have nothing to multiply.
              'auto-rows-[60px] grid-cols-2 md:grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
        )}
      >
        {items.map((item, index) => (
          <li
            key={item.id}
            className={cn(
              'relative overflow-hidden rounded-lg',
              variant === 'masonry'
                ? masonrySpans[index % masonrySpans.length]
                : 'aspect-square'
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              // The image is decorative inside this button; the button's own
              // label is what a screen reader announces.
              aria-label={item.alt_text?.trim() || `Open image ${index + 1} of ${count}`}
              aria-haspopup="dialog"
              className="group relative size-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Image
                src={item.image_url}
                alt=""
                fill
                sizes={
                  variant === 'masonry'
                    ? '(min-width: 768px) 33vw, 50vw'
                    : '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw'
                }
                // Every thumbnail is lazy — a gallery is rarely above the fold,
                // and eager-loading a whole grid is the single easiest way to
                // lose the performance budget.
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {active ? (
        <Modal
          open={isOpen}
          onClose={() => setOpenIndex(null)}
          variant="lightbox"
          size="full"
          // Names the dialog for assistive tech; visually hidden in this variant.
          title={active.alt_text?.trim() || `Image ${(openIndex ?? 0) + 1} of ${count}`}
          footer={
            count > 1 ? (
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>

                <p aria-live="polite" className="text-sm text-white/80 tabular-nums">
                  {(openIndex ?? 0) + 1} / {count}
                </p>

                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            ) : null
          }
        >
          <div className="relative mx-auto flex h-[75vh] w-full items-center justify-center">
            <Image
              // Keyed on the row id so React swaps the element between slides
              // rather than mutating src on one node — without it the previous
              // image lingers until the next one decodes.
              key={active.id}
              src={active.image_url}
              alt={active.alt_text?.trim() || ''}
              fill
              sizes="(min-width: 1280px) 1152px, 100vw"
              // object-contain, not cover: the lightbox is where the whole
              // image is meant to be visible, uncropped.
              className="object-contain"
            />
          </div>

          {active.alt_text?.trim() ? (
            <p className="mt-3 text-center text-sm text-white/70">{active.alt_text}</p>
          ) : null}
        </Modal>
      ) : null}
    </>
  )
}
