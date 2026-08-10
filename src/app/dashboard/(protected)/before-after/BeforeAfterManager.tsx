'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4) — see
// dashboard/services/ServicesManager.tsx for the pattern this follows.
import { useState } from 'react'
import Image from 'next/image'
import { ImageOff, Pencil, Trash2 } from 'lucide-react'
import CrudList from '@/components/dashboard/CrudList'
import BeforeAfterFormModal from './BeforeAfterFormModal'
import { deleteBeforeAfter, reorderBeforeAfters } from '@/lib/actions/beforeAfters'
import type { BeforeAfter } from '@/types/database'

function Thumb({ src }: { src: string | null }) {
  return (
    <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100">
      {src ? (
        <Image src={src} alt="" fill sizes="48px" className="object-cover" />
      ) : (
        <ImageOff className="size-5 text-slate-300" aria-hidden="true" />
      )}
    </div>
  )
}

function BeforeAfterRow({
  item,
  onEdit,
  onDelete,
}: {
  item: BeforeAfter
  onEdit: () => void
  onDelete: () => void
}) {
  const label = item.title?.trim() || 'Untitled pair'

  return (
    <div className="flex w-full items-center gap-3">
      <div className="flex shrink-0 -space-x-2">
        <Thumb src={item.before_image_url} />
        <Thumb src={item.after_image_url} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-slate-900">{label}</p>
        {item.description ? (
          <p className="mt-0.5 truncate text-sm text-slate-500">{item.description}</p>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${label}`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${label}`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function BeforeAfterManager({ beforeAfters }: { beforeAfters: BeforeAfter[] }) {
  const [formTarget, setFormTarget] = useState<BeforeAfter | 'new' | null>(null)

  async function handleReorder(orderedIds: string[]) {
    const result = await reorderBeforeAfters(orderedIds)
    if (!result.success) throw new Error(result.error ?? "Couldn't save the new order.")
  }

  return (
    <>
      <CrudList
        items={beforeAfters}
        renderRow={(item, { onDelete }) => (
          <BeforeAfterRow item={item} onEdit={() => setFormTarget(item)} onDelete={onDelete} />
        )}
        onReorder={handleReorder}
        onDelete={(item) => deleteBeforeAfter(item.id)}
        deleteTitle="Delete before/after pair?"
        getDeleteDescription={(item) =>
          `"${item.title?.trim() || 'This pair'}" will be permanently removed.`
        }
        onAdd={() => setFormTarget('new')}
        addLabel="Add before/after"
        emptyMessage="No before/after pairs yet. Add your first one to get started."
        noMatchMessage="No before/after pairs match your search."
        search={{
          placeholder: 'Search before/after…',
          predicate: (item, query) => {
            const q = query.toLowerCase()
            return (
              (item.title?.toLowerCase().includes(q) ?? false) ||
              (item.description?.toLowerCase().includes(q) ?? false)
            )
          },
        }}
      />

      {formTarget ? (
        <BeforeAfterFormModal
          item={formTarget === 'new' ? null : formTarget}
          onClose={() => setFormTarget(null)}
        />
      ) : null}
    </>
  )
}
