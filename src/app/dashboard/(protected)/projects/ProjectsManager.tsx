'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4), mirroring
// ServicesManager: this owns only what's project-specific — the row's markup
// and the add/edit modal — while search, category filtering, drag-to-reorder
// and delete confirmation live in CrudList, backed by Server Actions.
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ExternalLink, ImageOff, Images, Pencil, Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import CrudList from '@/components/dashboard/CrudList'
import ProjectFormModal from './ProjectFormModal'
import { deleteProject, reorderProjects } from '@/lib/actions/projects'
import { formatProjectDate } from '@/lib/projects'
import type { Project, Service } from '@/types/database'

function ProjectRow({
  project,
  onEdit,
  onDelete,
}: {
  project: Project
  onEdit: () => void
  onDelete: () => void
}) {
  const thumb = project.cover_image_url || project.images?.[0]?.url
  const date = formatProjectDate(project.completed_on)
  const imageCount = project.images?.length ?? 0

  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100">
        {thumb ? (
          <Image src={thumb} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <ImageOff className="size-5 text-slate-300" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate font-medium text-slate-900">{project.title}</span>
          <Badge variant={project.is_published ? 'success' : 'neutral'} size="sm">
            {project.is_published ? 'Published' : 'Draft'}
          </Badge>
          {project.category ? (
            <Badge variant="neutral" size="sm">
              {project.category}
            </Badge>
          ) : null}
          {project.project_url ? (
            <ExternalLink
              className="size-3.5 shrink-0 text-slate-400"
              aria-label="Has a project link"
            />
          ) : null}
        </div>
        {project.client_name || project.location || date || imageCount > 0 ? (
          <div className="mt-0.5 flex flex-wrap gap-3 text-xs text-slate-500">
            {project.client_name ? <span>{project.client_name}</span> : null}
            {project.location ? <span>{project.location}</span> : null}
            {date ? <span>{date}</span> : null}
            {imageCount > 0 ? (
              <span className="flex items-center gap-1">
                <Images aria-hidden="true" className="size-3.5" />
                {imageCount}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${project.title}`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${project.title}`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function ProjectsManager({
  projects,
  services,
}: {
  projects: Project[]
  /** Every service, for the form's "Services used" picker. Passed down rather
   *  than fetched in the modal so the list is one server round trip for the
   *  whole page, not one per modal open. */
  services: Service[]
}) {
  const [formTarget, setFormTarget] = useState<Project | 'new' | null>(null)

  // Distinct categories, for the add/edit form's category dropdown —
  // CrudList computes its own copy for the filter dropdown internally.
  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const project of projects) {
      if (project.category?.trim()) set.add(project.category.trim())
    }
    return Array.from(set).sort()
  }, [projects])

  async function handleReorder(orderedIds: string[]) {
    const result = await reorderProjects(orderedIds)
    if (!result.success) throw new Error(result.error ?? "Couldn't save the new order.")
  }

  return (
    <>
      <CrudList
        items={projects}
        renderRow={(project, { onDelete }) => (
          <ProjectRow project={project} onEdit={() => setFormTarget(project)} onDelete={onDelete} />
        )}
        onReorder={handleReorder}
        onDelete={(project) => deleteProject(project.id)}
        deleteTitle="Delete project?"
        getDeleteDescription={(project) => `"${project.title}" will be permanently removed.`}
        onAdd={() => setFormTarget('new')}
        addLabel="Add project"
        emptyMessage="No projects yet. Add your first one to get started."
        noMatchMessage="No projects match your search."
        search={{
          placeholder: 'Search projects…',
          predicate: (project, query) => {
            const q = query.toLowerCase()
            return (
              project.title.toLowerCase().includes(q) ||
              (project.client_name?.toLowerCase().includes(q) ?? false) ||
              (project.location?.toLowerCase().includes(q) ?? false) ||
              (project.description?.toLowerCase().includes(q) ?? false)
            )
          },
        }}
        filter={{
          label: 'Filter by category',
          allLabel: 'All categories',
          getValue: (project) => project.category,
        }}
      />

      {formTarget ? (
        <ProjectFormModal
          project={formTarget === 'new' ? null : formTarget}
          categories={categories}
          services={services}
          onClose={() => setFormTarget(null)}
        />
      ) : null}
    </>
  )
}
