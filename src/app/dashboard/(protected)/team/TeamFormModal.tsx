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
      facebook_url: member?.facebook_url ?? '',
      instagram_url: member?.instagram_url ?? '',
      twitter_url: member?.twitter_url ?? '',
      linkedin_url: member?.linkedin_url ?? '',
      youtube_url: member?.youtube_url ?? '',
      tiktok_url: member?.tiktok_url ?? '',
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

        <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />

        {/* Same six networks and the same two-column layout as the business
            Social links section in SettingsForm — the two editors doing the
            same job should not look like different features. Every field is
            optional; TeamGrid renders an icon only for the ones filled in. */}
        <fieldset className="flex flex-col gap-4">
          <legend className="text-sm font-medium text-slate-900">Social links</legend>
          <p className="text-sm text-slate-500">
            Optional. A bare domain is fine — &ldquo;instagram.com/name&rdquo; is saved as a full
            link.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Facebook"
              error={errors.facebook_url?.message}
              {...register('facebook_url')}
            />
            <Input
              label="Instagram"
              error={errors.instagram_url?.message}
              {...register('instagram_url')}
            />
            <Input
              label="Twitter / X"
              error={errors.twitter_url?.message}
              {...register('twitter_url')}
            />
            <Input
              label="LinkedIn"
              error={errors.linkedin_url?.message}
              {...register('linkedin_url')}
            />
            <Input
              label="YouTube"
              error={errors.youtube_url?.message}
              {...register('youtube_url')}
            />
            <Input label="TikTok" error={errors.tiktok_url?.message} {...register('tiktok_url')} />
          </div>
        </fieldset>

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
