'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

/* Internal to Header — the only reason this file exists is that
 * transparent-until-scroll needs a scroll listener, and putting "use client" on
 * Header itself would drag the logo, the nav and the whole markup tree into the
 * client bundle. Here the children stay server-rendered and are passed through
 * (CLAUDE.md §6, push the boundary down).
 *
 * Not a public component; nothing outside this directory imports it. */

export interface HeaderShellProps {
  className?: string
  /** Scroll distance in px before the header switches to its solid state. */
  threshold?: number
  children: React.ReactNode
}

export default function HeaderShell({ className, threshold = 8, children }: HeaderShellProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)

    // Run once on mount: a reload partway down the page, or a browser restoring
    // scroll position, would otherwise leave the header stuck in its top state.
    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return (
    <header
      // Consumed by group-data-[scrolled=true]: variants in Header, so the
      // server-rendered children can restyle without becoming client components.
      data-scrolled={scrolled}
      className={cn('group sticky top-0 z-40', className)}
    >
      {children}
    </header>
  )
}
