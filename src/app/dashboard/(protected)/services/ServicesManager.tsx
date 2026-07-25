'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4): this owns only what's
// services-specific — the row's markup and the add/edit modal — while search,
// category filtering, drag-to-reorder and delete confirmation all live in
// CrudList, backed by Server Actions (CLAUDE.md §4).
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Star, ImageOff, Pencil, Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import CrudList from '@/components/dashboard/CrudList'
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
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${service.title}`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function ServicesManager({ services }: { services: Service[] }) {
  const [formTarget, setFormTarget] = useState<Service | 'new' | null>(null)

  // Distinct categories, for the add/edit form's datalist suggestions —
  // CrudList computes its own copy for the filter dropdown internally.
  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const service of services) {
      if (service.category?.trim()) set.add(service.category.trim())
    }
    return Array.from(set).sort()
  }, [services])

  async function handleReorder(orderedIds: string[]) {
    const result = await reorderServices(orderedIds)
    if (!result.success) throw new Error(result.error ?? "Couldn't save the new order.")
  }

  return (
    <>
      <CrudList
        items={services}
        renderRow={(service, { onDelete }) => (
          <ServiceRow service={service} onEdit={() => setFormTarget(service)} onDelete={onDelete} />
        )}
        onReorder={handleReorder}
        onDelete={(service) => deleteService(service.id)}
        deleteTitle="Delete service?"
        getDeleteDescription={(service) => `"${service.title}" will be permanently removed.`}
        onAdd={() => setFormTarget('new')}
        addLabel="Add service"
        emptyMessage="No services yet. Add your first one to get started."
        noMatchMessage="No services match your search."
        search={{
          placeholder: 'Search services…',
          predicate: (service, query) => {
            const q = query.toLowerCase()
            return (
              service.title.toLowerCase().includes(q) ||
              (service.description?.toLowerCase().includes(q) ?? false)
            )
          },
        }}
        filter={{
          label: 'Filter by category',
          allLabel: 'All categories',
          getValue: (service) => service.category,
        }}
      />

      {formTarget ? (
        <ServiceFormModal
          service={formTarget === 'new' ? null : formTarget}
          categories={categories}
          onClose={() => setFormTarget(null)}
        />
      ) : null}
    </>
  )
}
