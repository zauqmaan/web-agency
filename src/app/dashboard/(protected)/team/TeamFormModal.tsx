'use client'

// Add/edit form for one team member, in a Modal. Mirrors
// dashboard/services/ServiceFormModal.tsx's pattern (RHF + zodResolver for
// instant feedback, the Server Action is the real gate — CLAUDE.md §4).
import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import SuggestField from '@/components/ui/SuggestField'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { createTeamMember, updateTeamMember } from '@/lib/actions/team'
import { teamSchema } from '@/lib/validation'
import type { Team } from '@/types/database'

type TeamFormValues = z.infer<typeof teamSchema>

export default function TeamFormModal({
  member,
  roles,
  onClose,
}: {
  /** null creates a new team member; otherwise the row being edited. */
  member: Team | null
  /** Existing role values, offered as dropdown entries. */
  roles: string[]
  onClose: () => void
}) {
  const isEditing = member !== null

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TeamFormValues>({
    resolver: zodResolver(teamSchema),
    defaultValues: {
      name: member?.name ?? '',
      role: member?.role ?? '',
      bio: member?.bio ?? '',
      image_url: member?.image_url ?? '',
      email: member?.email ?? '',
      linkedin_url: member?.linkedin_url ?? '',
    },
  })

  const [banner, setBanner] = useState<string | null>(null)

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = isEditing
      ? await updateTeamMember(member.id, values)
      : await createTeamMember(values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof TeamFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal open onClose={onClose} title={isEditing ? 'Edit team member' : 'Add team member'} size="lg">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Input label="Name" required error={errors.name?.message} {...register('name')} />

        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <SuggestField
              label="Role"
              placeholder="e.g. Head Chef"
              options={roles}
              noneLabel="No role"
              addLabel="Add new role…"
              value={field.value ?? ''}
              onChange={field.onChange}
              error={errors.role?.message}
            />
          )}
        />

        <Textarea label="Bio" rows={4} error={errors.bio?.message} {...register('bio')} />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
          <Input
            label="LinkedIn"
            placeholder="https://linkedin.com/in/…"
            error={errors.linkedin_url?.message}
            {...register('linkedin_url')}
          />
        </div>

        <Controller
          control={control}
          name="image_url"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <ImageUpload
                entityType="team"
                label="Photo"
                requireAlt={false}
                value={field.value ? { url: field.value, alt: '' } : null}
                onChange={(next) => field.onChange(next?.url ?? '')}
              />
              {errors.image_url ? (
                <p role="alert" className="text-sm text-red-600">
                  {errors.image_url.message}
                </p>
              ) : null}
            </div>
          )}
        />

        {banner ? (
          <p role="alert" className="text-sm text-red-600">
            {banner}
          </p>
        ) : null}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add team member'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
