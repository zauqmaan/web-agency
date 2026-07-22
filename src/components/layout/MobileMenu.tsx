'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types/template'

export interface MobileMenuProps {
  items: NavItem[]
  businessName: string
  /** Colour classes for the hamburger, so it can flip with a transparent header. */
  triggerClassName?: string
  className?: string
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])'

/**
 * Hamburger + slide-in drawer for narrow viewports.
 *
 * Rendered inline rather than through a portal: the drawer is fixed-position, so
 * it covers the viewport regardless, and staying in the tree means it inherits
 * the header's --brand-* scope instead of jumping to whatever is on <body>.
 */
export default function MobileMenu({
  items,
  businessName,
  triggerClassName,
  className,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const drawerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const drawerId = useId()

  // Close on navigation. Clicking a link also closes directly (below) — this
  // covers what a click handler misses: back/forward, and a redirect that lands
  // somewhere other than the href.
  //
  // Adjusted during render rather than in an effect. React's own guidance for
  // "reset state when a prop changes" — an effect here would paint the drawer
  // open on the new route first, then close it, which is a visible flash.
  const [lastPathname, setLastPathname] = useState(pathname)
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const drawer = drawerRef.current
      if (!drawer) return

      const focusable = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    // Scroll lock. The scrollbar width is swapped for padding so the page
    // behind does not jump sideways as it disappears.
    const { body } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    document.addEventListener('keydown', onKeyDown)
    drawerRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus()

    // Captured now rather than read in cleanup: the ref could point elsewhere by
    // the time this unwinds, and it is this button we want focus returned to.
    const trigger = triggerRef.current

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
      // Hand focus back to the hamburger, or it lands on <body> and the next
      // Tab restarts from the top of the page.
      trigger?.focus()
    }
  }, [open])

  return (
    <div className={cn('md:hidden', className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls={drawerId}
        className={cn(
          'inline-flex size-10 items-center justify-center rounded-md transition hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
          triggerClassName ?? 'text-text'
        )}
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      {/* Backdrop. Kept mounted so opacity can transition; pointer-events-none
       *  when closed stops it swallowing clicks on the page underneath. */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          'fixed inset-0 z-40 bg-black/50 transition-opacity duration-200',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
      />

      <div
        ref={drawerRef}
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label={`${businessName} menu`}
        // inert keeps the closed drawer out of the tab order and the
        // accessibility tree while still allowing the slide transition.
        inert={!open}
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col bg-background shadow-xl transition-transform duration-200 ease-out',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-text/10 p-4">
          <span className="font-semibold text-text">{businessName}</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex size-10 items-center justify-center rounded-md text-text/70 transition hover:bg-text/10 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
          {items
            .filter((item) => !item.highlight)
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-text transition hover:bg-text/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.label}
              </Link>
            ))}

          {items
            .filter((item) => item.highlight)
            .map((item) => (
              <Button
                key={item.href}
                href={item.href}
                fullWidth
                className="mt-3"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Button>
            ))}
        </nav>
      </div>
    </div>
  )
}
