'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4) — see
// dashboard/services/ServicesManager.tsx for the pattern this follows.
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Star, User, Pencil, Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import CrudList from '@/components/dashboard/CrudList'
import TestimonialFormModal from './TestimonialFormModal'
import { deleteTestimonial, reorderTestimonials } from '@/lib/actions/testimonials'
import type { Testimonial } from '@/types/database'

function TestimonialRow({
  testimonial,
  onEdit,
  onDelete,
}: {
  testimonial: Testimonial
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100">
        {testimonial.image_url ? (
          <Image src={testimonial.image_url} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <User className="size-5 text-slate-300" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate font-medium text-slate-900">{testimonial.name}</span>
          <span className="flex items-center gap-0.5" aria-label={`${testimonial.rating ?? 0} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                aria-hidden="true"
                className={
                  n <= (testimonial.rating ?? 0)
                    ? 'size-3.5 fill-amber-400 text-amber-400'
                    : 'size-3.5 fill-none text-slate-300'
                }
              />
            ))}
          </span>
          {testimonial.featured ? (
            <Badge variant="accent" size="sm">
              Featured
            </Badge>
          ) : null}
          {testimonial.service ? (
            <Badge variant="neutral" size="sm">
              {testimonial.service}
            </Badge>
          ) : null}
        </div>
        <p className="mt-0.5 truncate text-sm text-slate-500">{testimonial.text}</p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${testimonial.name}'s testimonial`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${testimonial.name}'s testimonial`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function TestimonialsManager({ testimonials }: { testimonials: Testimonial[] }) {
  const [formTarget, setFormTarget] = useState<Testimonial | 'new' | null>(null)

  // Distinct "service" values, for the add/edit form's datalist suggestions.
  const services = useMemo(() => {
    const set = new Set<string>()
    for (const t of testimonials) {
      if (t.service?.trim()) set.add(t.service.trim())
    }
    return Array.from(set).sort()
  }, [testimonials])

  async function handleReorder(orderedIds: string[]) {
    const result = await reorderTestimonials(orderedIds)
    if (!result.success) throw new Error(result.error ?? "Couldn't save the new order.")
  }

  return (
    <>
      <CrudList
        items={testimonials}
        renderRow={(testimonial, { onDelete }) => (
          <TestimonialRow
            testimonial={testimonial}
            onEdit={() => setFormTarget(testimonial)}
            onDelete={onDelete}
          />
        )}
        onReorder={handleReorder}
        onDelete={(testimonial) => deleteTestimonial(testimonial.id)}
        deleteTitle="Delete testimonial?"
        getDeleteDescription={(testimonial) =>
          `${testimonial.name}'s testimonial will be permanently removed.`
        }
        onAdd={() => setFormTarget('new')}
        addLabel="Add testimonial"
        emptyMessage="No testimonials yet. Add your first one to get started."
        noMatchMessage="No testimonials match your search."
        search={{
          placeholder: 'Search testimonials…',
          predicate: (testimonial, query) => {
            const q = query.toLowerCase()
            return (
              testimonial.name.toLowerCase().includes(q) ||
              testimonial.text.toLowerCase().includes(q)
            )
          },
        }}
        filter={{
          label: 'Filter by service',
          allLabel: 'All services',
          getValue: (testimonial) => testimonial.service,
        }}
      />

      {formTarget ? (
        <TestimonialFormModal
          testimonial={formTarget === 'new' ? null : formTarget}
          services={services}
          onClose={() => setFormTarget(null)}
        />
      ) : null}
    </>
  )
}
