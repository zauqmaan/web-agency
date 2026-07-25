'use client'

// Generic drag-to-reorder list. Owns the drag interaction and optimistic
// reordering only — persisting the new order is delegated to onReorder so
// this stays usable for services, testimonials, team, gallery, faqs, and
// before/afters alike (CLAUDE.md §4: one component, no per-table variants).
import { useState, type ReactNode } from 'react'
import { GripVertical, ChevronUp, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SortableListProps<T extends { id: string }> {
  /** Already ordered by sort_order ascending. */
  items: T[]
  renderItem: (item: T) => ReactNode
  /** Receives ids in their new order; the caller assigns sort_order = index
   *  and persists it (typically a Server Action + revalidatePath). Throwing
   *  or rejecting rolls the list back to its previous order. */
  onReorder: (orderedIds: string[]) => Promise<void> | void
  getId?: (item: T) => string
  className?: string
}

export default function SortableList<T extends { id: string }>({
  items,
  renderItem,
  onReorder,
  getId = (item) => item.id,
  className,
}: SortableListProps<T>) {
  const [order, setOrder] = useState(items)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [overId, setOverId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Reset local order when the parent's items change (e.g. a revalidated
  // fetch) — during render, not an effect, per React's "adjusting state
  // when a prop changes" pattern.
  const [syncedItems, setSyncedItems] = useState(items)
  if (items !== syncedItems) {
    setSyncedItems(items)
    setOrder(items)
  }

  async function persist(next: T[]) {
    const previous = order
    setOrder(next)
    setSaving(true)
    setError(null)
    try {
      await onReorder(next.map(getId))
    } catch (err) {
      console.error('[SortableList] reorder failed:', err)
      setOrder(previous)
      setError("Couldn't save the new order. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  function moveBy(id: string, delta: number) {
    const index = order.findIndex((item) => getId(item) === id)
    const target = index + delta
    if (index === -1 || target < 0 || target >= order.length) return
    const next = [...order]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    void persist(next)
  }

  function handleDrop(targetId: string) {
    if (!draggingId || draggingId === targetId) return
    const from = order.findIndex((item) => getId(item) === draggingId)
    const to = order.findIndex((item) => getId(item) === targetId)
    if (from === -1 || to === -1) return
    const next = [...order]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    void persist(next)
  }

  return (
    <div className={className}>
      {error ? (
        <p role="alert" className="mb-2 text-sm text-red-600">
          {error}
        </p>
      ) : null}

      <ul className="flex flex-col gap-2">
        {order.map((item, index) => {
          const id = getId(item)
          const isDragging = draggingId === id
          const isOver = overId === id && draggingId !== null && draggingId !== id

          return (
            <li
              key={id}
              draggable={!saving}
              onDragStart={() => setDraggingId(id)}
              onDragOver={(e) => {
                e.preventDefault()
                if (draggingId && draggingId !== id) setOverId(id)
              }}
              onDragLeave={() => setOverId((current) => (current === id ? null : current))}
              onDrop={(e) => {
                e.preventDefault()
                handleDrop(id)
                setDraggingId(null)
                setOverId(null)
              }}
              onDragEnd={() => {
                setDraggingId(null)
                setOverId(null)
              }}
              className={cn(
                'flex items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2 transition',
                isDragging && 'opacity-50',
                isOver && 'border-slate-400 ring-1 ring-slate-400'
              )}
            >
              <span
                className={cn('cursor-grab text-slate-400', saving && 'pointer-events-none opacity-50')}
                aria-hidden="true"
              >
                <GripVertical className="size-4" />
              </span>

              <div className="min-w-0 flex-1">{renderItem(item)}</div>

              {/* Up/down buttons: the drag handle above has no keyboard
                  equivalent, so this is what makes reordering possible
                  without a mouse (CLAUDE.md §8, keyboard navigable). */}
              <div className="flex shrink-0 flex-col">
                <button
                  type="button"
                  onClick={() => moveBy(id, -1)}
                  disabled={saving || index === 0}
                  aria-label="Move up"
                  className="rounded text-slate-400 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:pointer-events-none disabled:opacity-30"
                >
                  <ChevronUp className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveBy(id, 1)}
                  disabled={saving || index === order.length - 1}
                  aria-label="Move down"
                  className="rounded text-slate-400 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:pointer-events-none disabled:opacity-30"
                >
                  <ChevronDown className="size-4" />
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
