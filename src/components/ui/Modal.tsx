'use client'

import { useCallback, useEffect, useId, useRef, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ModalSize = 'sm' | 'md' | 'lg' | 'full'
export type ModalVariant = 'panel' | 'lightbox'

const sizeClasses: Record<ModalSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  full: 'max-w-6xl',
}

/** Everything tabbable, minus anything explicitly removed from the tab order. */
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

/* Hydration-safe "are we in the browser yet" check. The store never changes, so
 * the subscribe callback is a no-op; the value differs only between the server
 * snapshot (false) and the client snapshot (true). Doing this with
 * useState + useEffect would set state during an effect and cascade a render. */
const subscribeToNothing = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export interface ModalProps {
  open: boolean
  onClose: () => void
  /** Accessible name for the dialog. Required — an unnamed dialog is announced
   *  as just "dialog", which tells a screen-reader user nothing. */
  title: string
  /** Hide the title visually while keeping it for assistive tech. */
  hideTitle?: boolean
  description?: string
  size?: ModalSize
  /**
   * 'panel'    — the standard dialog: opaque card, heading, optional footer.
   * 'lightbox' — image viewer: near-black backdrop, transparent chrome-free
   *              panel, close button floated over the content. A lightbox is a
   *              modal dialog in every respect that matters (role, Escape,
   *              focus trap, scroll lock), so it is a variant here rather than
   *              a second component re-implementing all of it (CLAUDE.md §6).
   */
  variant?: ModalVariant
  /** Pinned to the bottom of the panel, outside the scrolling body. */
  footer?: React.ReactNode
  /** Disable dismissal by backdrop click — for destructive confirmations where
   *  a stray click should not discard the decision. Escape still works. */
  closeOnBackdropClick?: boolean
  className?: string
  children?: React.ReactNode
}

export default function Modal({
  open,
  onClose,
  title,
  hideTitle = false,
  description,
  size = 'md',
  variant = 'panel',
  footer,
  closeOnBackdropClick = true,
  className,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  // The element focused before opening, so focus can be handed back on close.
  const previouslyFocusedRef = useRef<HTMLElement | null>(null)
  // document does not exist during SSR, so the portal target is only available
  // once we are on the client.
  const mounted = useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot)

  const titleId = useId()
  const descriptionId = useId()
  const isLightbox = variant === 'lightbox'

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((element) => element.offsetParent !== null || element === document.activeElement)

      if (focusable.length === 0) {
        // Nothing to move to — keep focus on the panel rather than letting Tab
        // escape to the page behind the dialog.
        event.preventDefault()
        panel.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    },
    [onClose]
  )

  useEffect(() => {
    if (!open) return

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null

    // Lock background scroll. The scrollbar's width is replaced with padding so
    // the page behind does not visibly jump sideways as it disappears.
    const { body } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    document.addEventListener('keydown', handleKeyDown)

    // Focus the first control if there is one, otherwise the panel itself.
    const panel = panelRef.current
    const firstFocusable = panel?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
    ;(firstFocusable ?? panel)?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
      previouslyFocusedRef.current?.focus()
    }
  }, [open, handleKeyDown])

  if (!mounted || !open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      // Fires on the backdrop only. Using mousedown rather than click means a
      // drag that starts inside the panel and releases outside does not close it.
      onMouseDown={(event) => {
        if (closeOnBackdropClick && event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={cn('absolute inset-0', isLightbox ? 'bg-black/90' : 'bg-black/50')}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          'relative flex max-h-[90vh] w-full flex-col focus:outline-none',
          isLightbox ? 'max-h-full' : 'rounded-lg bg-background shadow-xl',
          sizeClasses[size],
          className
        )}
      >
        <div
          className={cn(
            'flex items-start justify-between gap-4',
            // The lightbox has no header band — the close button floats over
            // the image instead of reserving a strip above it.
            isLightbox ? 'pointer-events-none absolute inset-x-0 top-0 z-10 p-2' : 'p-6 pb-4'
          )}
        >
          <div className={cn(hideTitle || isLightbox ? 'sr-only' : undefined)}>
            <h2 id={titleId} className="text-lg font-semibold text-text">
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="mt-1 text-sm text-text/70">
                {description}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className={cn(
              'rounded-md p-1.5 transition focus-visible:outline-2 focus-visible:outline-offset-2',
              isLightbox
                ? 'pointer-events-auto ml-auto bg-black/40 text-white hover:bg-black/60 focus-visible:outline-white'
                : '-mt-1 -mr-1 text-text/60 hover:bg-text/10 hover:text-text focus-visible:outline-primary'
            )}
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div
          className={cn(
            isLightbox
              ? 'flex min-h-0 flex-1 flex-col justify-center'
              : 'overflow-y-auto px-6 pb-6 text-text'
          )}
        >
          {children}
        </div>

        {footer ? (
          <div
            className={cn(
              'flex gap-3',
              isLightbox
                ? 'justify-center px-4 py-3'
                : 'justify-end border-t border-text/10 px-6 py-4'
            )}
          >
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body
  )
}
