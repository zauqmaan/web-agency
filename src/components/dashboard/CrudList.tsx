'use client'

// Generic dashboard list: optional search, optional single-field filter,
// drag-to-reorder (via SortableList) that yields to a plain filtered list
// whenever a search/filter is narrowing what's visible (sort_order is global,
// so reordering a filtered subset would corrupt it), an "Add" button, and a
// delete-confirmation modal. Everything entity-specific — the row's markup,
// the add/edit form — stays with the caller; this owns only the list
// mechanics every /dashboard/* content page shares (CLAUDE.md §4).
import { useMemo, useState, type ReactNode } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Modal from '@/components/ui/Modal'
import SortableList from '@/components/dashboard/SortableList'

export interface CrudListSearchConfig<T> {
  placeholder: string
  predicate: (item: T, query: string) => boolean
}

export interface CrudListFilterConfig<T> {
  label: string
  allLabel: string
  getValue: (item: T) => string | null
}

export interface CrudListProps<T extends { id: string }> {
  items: T[]
  /** The row's own markup. `onDelete` opens this list's delete-confirmation
   *  modal for `item` — editing is entirely the caller's concern (its own
   *  modal state), since forms differ per entity but deletion doesn't. */
  renderRow: (item: T, actions: { onDelete: () => void }) => ReactNode
  getId?: (item: T) => string
  /** Omit for entities with no sort_order to persist to — blog posts sort by
   *  published_at, so there is no manual order to drag. The list then renders
   *  plain rows instead of SortableList, rather than offering a drag that
   *  silently wouldn't stick. */
  onReorder?: (orderedIds: string[]) => Promise<void>
  onDelete: (item: T) => Promise<{ success: boolean; error?: string }>
  deleteTitle: string
  getDeleteDescription: (item: T) => string
  onAdd: () => void
  addLabel: string
  /** Shown when there are no rows at all. */
  emptyMessage: string
  /** Shown when search/filter narrowed the list to nothing. */
  noMatchMessage: string
  search?: CrudListSearchConfig<T>
  filter?: CrudListFilterConfig<T>
}

export default function CrudList<T extends { id: string }>({
  items,
  renderRow,
  getId = (item) => item.id,
  onReorder,
  onDelete,
  deleteTitle,
  getDeleteDescription,
  onAdd,
  addLabel,
  emptyMessage,
  noMatchMessage,
  search,
  filter,
}: CrudListProps<T>) {
  const [query, setQuery] = useState('')
  const [filterValue, setFilterValue] = useState('all')
  const [deleteTarget, setDeleteTarget] = useState<T | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [reorderError, setReorderError] = useState<string | null>(null)

  const filterOptions = useMemo(() => {
    if (!filter) return []
    const set = new Set<string>()
    for (const item of items) {
      const value = filter.getValue(item)?.trim()
      if (value) set.add(value)
    }
    return Array.from(set).sort()
  }, [items, filter])

  const searchActive = Boolean(search) && query.trim() !== ''
  const filterActive = Boolean(filter) && filterValue !== 'all'
  const isFiltered = searchActive || filterActive

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesFilter = !filterActive || filter?.getValue(item) === filterValue
      const matchesSearch = !searchActive || (search?.predicate(item, query.trim()) ?? true)
      return matchesFilter && matchesSearch
    })
    // filter/search objects are recreated every render by the caller; only the
    // primitive state and the item list should trigger a recompute.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, query, filterValue, searchActive, filterActive])

  const reorderable = Boolean(onReorder)

  async function handleReorder(orderedIds: string[]) {
    if (!onReorder) return
    setReorderError(null)
    try {
      await onReorder(orderedIds)
    } catch (err) {
      setReorderError(err instanceof Error ? err.message : "Couldn't save the new order.")
      throw err
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return
    setDeleting(true)
    setDeleteError(null)
    const result = await onDelete(deleteTarget)
    setDeleting(false)
    if (!result.success) {
      setDeleteError(result.error ?? 'Something went wrong. Please try again.')
      return
    }
    setDeleteTarget(null)
  }

  function renderClearHint() {
    if (!reorderable || !isFiltered) return null
    const subject = search && filter ? 'search and filters' : search ? 'search' : 'filters'
    return <p className="text-xs text-slate-400">Clear {subject} to drag-reorder.</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap gap-3">
          {search ? (
            <Input
              wrapperClassName="min-w-[200px] max-w-sm flex-1"
              placeholder={search.placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={search.placeholder}
            />
          ) : null}
          {filter ? (
            <Select
              wrapperClassName="w-48"
              aria-label={filter.label}
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              options={[
                { value: 'all', label: filter.allLabel },
                ...filterOptions.map((value) => ({ value, label: value })),
              ]}
            />
          ) : null}
        </div>
        <Button onClick={onAdd}>{addLabel}</Button>
      </div>

      {reorderError ? (
        <p role="alert" className="text-sm text-red-600">
          {reorderError}
        </p>
      ) : null}

      {items.length === 0 ? (
        <p className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          {emptyMessage}
        </p>
      ) : filtered.length === 0 ? (
        <p className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          {noMatchMessage}
        </p>
      ) : isFiltered || !reorderable ? (
        <ul className="flex flex-col gap-2">
          {filtered.map((item) => (
            <li key={getId(item)} className="rounded-md border border-slate-200 bg-white px-3 py-2">
              {renderRow(item, { onDelete: () => setDeleteTarget(item) })}
            </li>
          ))}
        </ul>
      ) : (
        <SortableList
          items={items}
          getId={getId}
          onReorder={handleReorder}
          renderItem={(item) => renderRow(item, { onDelete: () => setDeleteTarget(item) })}
        />
      )}

      {items.length > 0 ? renderClearHint() : null}

      <Modal
        open={deleteTarget !== null}
        onClose={() => {
          if (deleting) return
          setDeleteTarget(null)
          setDeleteError(null)
        }}
        title={deleteTitle}
        description={deleteTarget ? getDeleteDescription(deleteTarget) : undefined}
        size="sm"
        closeOnBackdropClick={!deleting}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button
              className="bg-red-600 focus-visible:outline-red-600"
              loading={deleting}
              onClick={handleDeleteConfirm}
            >
              Delete
            </Button>
          </>
        }
      >
        {deleteError ? (
          <p role="alert" className="text-sm text-red-600">
            {deleteError}
          </p>
        ) : null}
      </Modal>
    </div>
  )
}
