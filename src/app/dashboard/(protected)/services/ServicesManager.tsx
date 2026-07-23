'use client'

// List + search/category filter + add/edit modal + delete confirmation +
// drag-to-reorder, all backed by Server Actions (CLAUDE.md §4). Reordering
// only makes sense over the *whole* list — sort_order is global — so it's
// swapped for a plain filtered list (no drag handles) whenever a search or
// category filter is narrowing what's visible.
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Plus, Pencil, Trash2, Star, ImageOff } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import SortableList from '@/components/dashboard/SortableList'
import ServiceFormModal from './ServiceFormModal'
import { deleteService, reorderServices } from '@/lib/actions/services'
import type { Service } from '@/types/database'

function ServiceRow({
  service,
  onEdit,
  onDelete,
}: {
  service: Service
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100">
        {service.image_url ? (
          <Image src={service.image_url} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <ImageOff className="size-5 text-slate-300" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate font-medium text-slate-900">{service.title}</span>
          {service.featured ? (
            <Star
              className="size-3.5 shrink-0 fill-amber-400 text-amber-400"
              aria-label="Featured"
            />
          ) : null}
          <Badge variant={service.is_published ? 'success' : 'neutral'} size="sm">
            {service.is_published ? 'Published' : 'Draft'}
          </Badge>
          {service.category ? (
            <Badge variant="neutral" size="sm">
              {service.category}
            </Badge>
          ) : null}
        </div>
        {service.price || service.duration ? (
          <div className="mt-0.5 flex gap-3 text-xs text-slate-500">
            {service.price ? <span>{service.price}</span> : null}
            {service.duration ? <span>{service.duration}</span> : null}
          </div>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${service.title}`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${service.title}`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function ServicesManager({ services }: { services: Service[] }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [formTarget, setFormTarget] = useState<Service | 'new' | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [reorderError, setReorderError] = useState<string | null>(null)

  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const service of services) {
      if (service.category?.trim()) set.add(service.category.trim())
    }
    return Array.from(set).sort()
  }, [services])

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return services.filter((service) => {
      const matchesCategory = category === 'all' || service.category === category
      const matchesSearch =
        !query ||
        service.title.toLowerCase().includes(query) ||
        (service.description?.toLowerCase().includes(query) ?? false)
      return matchesCategory && matchesSearch
    })
  }, [services, search, category])

  const isFiltered = search.trim() !== '' || category !== 'all'

  async function handleReorder(orderedIds: string[]) {
    setReorderError(null)
    const result = await reorderServices(orderedIds)
    if (!result.success) {
      setReorderError(result.error ?? "Couldn't save the new order.")
      throw new Error(result.error ?? 'reorder failed')
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return
    setDeleting(true)
    setDeleteError(null)
    const result = await deleteService(deleteTarget.id)
    setDeleting(false)
    if (!result.success) {
      setDeleteError(result.error ?? 'Something went wrong. Please try again.')
      return
    }
    setDeleteTarget(null)
  }

  function renderRow(service: Service) {
    return (
      <ServiceRow
        service={service}
        onEdit={() => setFormTarget(service)}
        onDelete={() => setDeleteTarget(service)}
      />
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap gap-3">
          <Input
            wrapperClassName="min-w-[200px] max-w-sm flex-1"
            placeholder="Search services…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search services"
          />
          <Select
            wrapperClassName="w-48"
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: 'all', label: 'All categories' },
              ...categories.map((c) => ({ value: c, label: c })),
            ]}
          />
        </div>
        <Button onClick={() => setFormTarget('new')}>
          <Plus className="size-4" />
          Add service
        </Button>
      </div>

      {reorderError ? (
        <p role="alert" className="text-sm text-red-600">
          {reorderError}
        </p>
      ) : null}

      {services.length === 0 ? (
        <p className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No services yet. Add your first one to get started.
        </p>
      ) : filtered.length === 0 ? (
        <p className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No services match your search.
        </p>
      ) : isFiltered ? (
        <ul className="flex flex-col gap-2">
          {filtered.map((service) => (
            <li
              key={service.id}
              className="rounded-md border border-slate-200 bg-white px-3 py-2"
            >
              {renderRow(service)}
            </li>
          ))}
        </ul>
      ) : (
        <SortableList items={services} getId={(s) => s.id} onReorder={handleReorder} renderItem={renderRow} />
      )}

      {isFiltered && services.length > 0 ? (
        <p className="text-xs text-slate-400">Clear search and category filters to drag-reorder.</p>
      ) : null}

      {formTarget ? (
        <ServiceFormModal
          service={formTarget === 'new' ? null : formTarget}
          categories={categories}
          onClose={() => setFormTarget(null)}
        />
      ) : null}

      <Modal
        open={deleteTarget !== null}
        onClose={() => {
          if (deleting) return
          setDeleteTarget(null)
          setDeleteError(null)
        }}
        title="Delete service?"
        description={
          deleteTarget ? `"${deleteTarget.title}" will be permanently removed.` : undefined
        }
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
