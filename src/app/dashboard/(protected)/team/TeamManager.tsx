'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4) — see
// dashboard/services/ServicesManager.tsx for the pattern this follows.
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { User, Pencil, Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import CrudList from '@/components/dashboard/CrudList'
import TeamFormModal from './TeamFormModal'
import { deleteTeamMember, reorderTeam } from '@/lib/actions/team'
import type { Team } from '@/types/database'

function TeamRow({
  member,
  onEdit,
  onDelete,
}: {
  member: Team
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100">
        {member.image_url ? (
          <Image src={member.image_url} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <User className="size-5 text-slate-300" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate font-medium text-slate-900">{member.name}</span>
          {member.role ? (
            <Badge variant="neutral" size="sm">
              {member.role}
            </Badge>
          ) : null}
        </div>
        {member.bio ? <p className="mt-0.5 truncate text-sm text-slate-500">{member.bio}</p> : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${member.name}`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${member.name}`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function TeamManager({ team }: { team: Team[] }) {
  const [formTarget, setFormTarget] = useState<Team | 'new' | null>(null)

  // Distinct roles, for the add/edit form's datalist suggestions.
  const roles = useMemo(() => {
    const set = new Set<string>()
    for (const member of team) {
      if (member.role?.trim()) set.add(member.role.trim())
    }
    return Array.from(set).sort()
  }, [team])

  async function handleReorder(orderedIds: string[]) {
    const result = await reorderTeam(orderedIds)
    if (!result.success) throw new Error(result.error ?? "Couldn't save the new order.")
  }

  return (
    <>
      <CrudList
        items={team}
        renderRow={(member, { onDelete }) => (
          <TeamRow member={member} onEdit={() => setFormTarget(member)} onDelete={onDelete} />
        )}
        onReorder={handleReorder}
        onDelete={(member) => deleteTeamMember(member.id)}
        deleteTitle="Delete team member?"
        getDeleteDescription={(member) => `"${member.name}" will be permanently removed.`}
        onAdd={() => setFormTarget('new')}
        addLabel="Add team member"
        emptyMessage="No team members yet. Add your first one to get started."
        noMatchMessage="No team members match your search."
        search={{
          placeholder: 'Search team…',
          predicate: (member, query) => {
            const q = query.toLowerCase()
            return (
              member.name.toLowerCase().includes(q) || (member.role?.toLowerCase().includes(q) ?? false)
            )
          },
        }}
        filter={{
          label: 'Filter by role',
          allLabel: 'All roles',
          getValue: (member) => member.role,
        }}
      />

      {formTarget ? (
        <TeamFormModal
          member={formTarget === 'new' ? null : formTarget}
          roles={roles}
          onClose={() => setFormTarget(null)}
        />
      ) : null}
    </>
  )
}
