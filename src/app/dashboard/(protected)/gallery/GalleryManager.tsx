'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4) — see
// dashboard/services/ServicesManager.tsx for the pattern this follows. Create
// is the one exception: it's a separate multi-file upload modal
// (GalleryUploadModal), since "Add" here means several images at once, not
// one row's worth of fields.
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ImageOff, Pencil, Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import CrudList from '@/components/dashboard/CrudList'
import GalleryUploadModal from './GalleryUploadModal'
import GalleryEditModal from './GalleryEditModal'
import { deleteGalleryItem, reorderGallery } from '@/lib/actions/gallery'
import type { GalleryItem } from '@/types/database'

function GalleryRow({
  item,
  onEdit,
  onDelete,
}: {
  item: GalleryItem
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100">
        {item.image_url ? (
          <Image src={item.image_url} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <ImageOff className="size-5 text-slate-300" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-slate-900">{item.alt_text || 'Untitled image'}</p>
        {item.category ? (
          <Badge variant="neutral" size="sm" className="mt-0.5">
            {item.category}
          </Badge>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${item.alt_text || 'image'}`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${item.alt_text || 'image'}`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function GalleryManager({ gallery }: { gallery: GalleryItem[] }) {
  const [uploadOpen, setUploadOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<GalleryItem | null>(null)

  // Distinct categories, for the upload/edit forms' datalist suggestions.
  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const item of gallery) {
      if (item.category?.trim()) set.add(item.category.trim())
    }
    return Array.from(set).sort()
  }, [gallery])

  async function handleReorder(orderedIds: string[]) {
    const result = await reorderGallery(orderedIds)
    if (!result.success) throw new Error(result.error ?? "Couldn't save the new order.")
  }

  return (
    <>
      <CrudList
        items={gallery}
        renderRow={(item, { onDelete }) => (
          <GalleryRow item={item} onEdit={() => setEditTarget(item)} onDelete={onDelete} />
        )}
        onReorder={handleReorder}
        onDelete={(item) => deleteGalleryItem(item.id)}
        deleteTitle="Delete image?"
        getDeleteDescription={(item) =>
          `"${item.alt_text || 'This image'}" will be permanently removed.`
        }
        onAdd={() => setUploadOpen(true)}
        addLabel="Add images"
        emptyMessage="No images yet. Add your first ones to get started."
        noMatchMessage="No images match your search."
        search={{
          placeholder: 'Search gallery…',
          predicate: (item, query) => item.alt_text?.toLowerCase().includes(query.toLowerCase()) ?? false,
        }}
        filter={{
          label: 'Filter by category',
          allLabel: 'All categories',
          getValue: (item) => item.category,
        }}
      />

      {uploadOpen ? (
        <GalleryUploadModal categories={categories} onClose={() => setUploadOpen(false)} />
      ) : null}

      {editTarget ? (
        <GalleryEditModal item={editTarget} categories={categories} onClose={() => setEditTarget(null)} />
      ) : null}
    </>
  )
}
