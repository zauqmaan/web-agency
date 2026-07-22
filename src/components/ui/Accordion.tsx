'use client'

import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AccordionItem {
  title: string
  content: React.ReactNode
}

export interface AccordionProps {
  items: AccordionItem[]
  /** Allow several panels open at once. Default is one at a time. */
  allowMultiple?: boolean
  /** Indexes open on first render. */
  defaultOpen?: number[]
  className?: string
}

/**
 * Disclosure list — the FAQ section is the main consumer.
 *
 * Built on buttons and aria-expanded rather than <details>/<summary>: the
 * native element cannot be animated reliably across browsers and does not
 * support the single-open-at-a-time behaviour without fighting it.
 */
export default function Accordion({
  items,
  allowMultiple = false,
  defaultOpen = [],
  className,
}: AccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<number[]>(defaultOpen)
  const baseId = useId()

  function toggle(index: number) {
    setOpenIndexes((current) => {
      const isOpen = current.includes(index)
      if (allowMultiple) {
        return isOpen ? current.filter((i) => i !== index) : [...current, index]
      }
      return isOpen ? [] : [index]
    })
  }

  // An accordion with nothing in it renders nothing rather than an empty
  // bordered box (CLAUDE.md §6 — empty data must degrade gracefully).
  if (items.length === 0) return null

  return (
    <div className={cn('divide-y divide-text/10 border-y border-text/10', className)}>
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index)
        const triggerId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={index}>
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-text transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{item.title}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'size-5 shrink-0 text-text/50 transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>
            </h3>

            {/* grid-template-rows 0fr → 1fr animates open without needing a
             *  measured pixel height. hidden until open keeps collapsed content
             *  out of the accessibility tree and out of in-page find. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows] duration-200 ease-out',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-4 text-text/80">{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
