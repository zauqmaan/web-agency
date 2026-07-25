'use client'

// Mirrors ContactForm.tsx's pattern (RHF + zodResolver for instant feedback,
// the Server Action is the real gate — CLAUDE.md §4), extended with a fixed
// 7-row working_hours array. toFieldErrors() in lib/validation.ts is
// path-based specifically so nested errors like working_hours.2.open land on
// the right row instead of disappearing.
import { useMemo, useState } from 'react'
import { useForm, type Path } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import { updateBusinessDetails } from '@/lib/actions/business'
import { buildBusinessDetailsSchema, WORKING_DAYS, IANA_TIMEZONES } from '@/lib/validation'
import { extractMapEmbedUrl } from '@/components/sections/MapSection'
import type { Business, WorkingHours } from '@/types/database'

type BusinessFormValues = z.infer<ReturnType<typeof buildBusinessDetailsSchema>>

function buildWorkingHoursDefaults(existing: WorkingHours[] | null): BusinessFormValues['working_hours'] {
  return WORKING_DAYS.map((day) => {
    const found = existing?.find((h) => h.day === day)
    return {
      day,
      open: found?.open ?? '',
      close: found?.close ?? '',
      closed: found?.closed ?? true,
    }
  })
}

export default function BusinessForm({ business }: { business: Business }) {
  // Grandfathers the row's existing timezone into both the resolver and the
  // dropdown itself — a <select> can't submit a value that isn't one of its
  // own <option>s, so without adding it here the browser would silently swap
  // a non-IANA legacy value for whatever option happens to be first, even
  // though the schema now tolerates the original string.
  const schema = useMemo(() => buildBusinessDetailsSchema(business.timezone ?? undefined), [business.timezone])
  const timezoneOptions = useMemo(() => {
    const base = IANA_TIMEZONES.map((tz) => ({ value: tz, label: tz }))
    const current = business.timezone?.trim()
    if (current && !IANA_TIMEZONES.includes(current)) {
      return [{ value: current, label: `${current} (current — not a standard zone)` }, ...base]
    }
    return base
  }, [business.timezone])

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BusinessFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: business.name ?? '',
      tagline: business.tagline ?? '',
      description: business.description ?? '',
      phone: business.phone ?? '',
      whatsapp: business.whatsapp ?? '',
      email: business.email ?? '',
      address: business.address ?? '',
      city: business.city ?? '',
      state: business.state ?? '',
      zip: business.zip ?? '',
      country: business.country ?? '',
      timezone: business.timezone ?? 'UTC',
      google_maps_embed: business.google_maps_embed ?? '',
      notification_email: business.notification_email ?? '',
      working_hours: buildWorkingHoursDefaults(business.working_hours),
    },
  })

  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const mapEmbedValue = watch('google_maps_embed')
  const mapRecognized = extractMapEmbedUrl(mapEmbedValue) !== null
  const workingHoursValues = watch('working_hours')

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = await updateBusinessDetails(values)

    if (result.success) {
      setBanner({ type: 'success', message: 'Business details saved.' })
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as Path<BusinessFormValues>, { message })
      }
    }
    setBanner({ type: 'error', message: result.error ?? 'Please check the form and try again.' })
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Basic info</h2>
        <Input label="Business name" required error={errors.name?.message} {...register('name')} />
        <Input label="Tagline" error={errors.tagline?.message} {...register('tagline')} />
        <Textarea
          label="Description"
          rows={5}
          error={errors.description?.message}
          {...register('description')}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
          <Input label="WhatsApp" error={errors.whatsapp?.message} {...register('whatsapp')} />
          <Input
            label="Public email"
            type="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Notification email"
            type="email"
            helpText="Where contact and booking form submissions are sent."
            error={errors.notification_email?.message}
            {...register('notification_email')}
          />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Address</h2>
        <Input label="Street address" error={errors.address?.message} {...register('address')} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input label="City" error={errors.city?.message} {...register('city')} />
          <Input label="State / region" error={errors.state?.message} {...register('state')} />
          <Input label="ZIP / postal code" error={errors.zip?.message} {...register('zip')} />
          <Input label="Country" error={errors.country?.message} {...register('country')} />
        </div>
        <Select
          label="Timezone"
          options={timezoneOptions}
          error={errors.timezone?.message}
          {...register('timezone')}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Working hours</h2>
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          {WORKING_DAYS.map((day, index) => {
            const isClosed = workingHoursValues?.[index]?.closed ?? false
            const rowError = errors.working_hours?.[index]?.open?.message

            return (
              <div
                key={day}
                className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-0"
              >
                <span className="w-24 shrink-0 text-sm font-medium text-slate-700 capitalize">
                  {day}
                </span>

                {/* No input for `day` — it's fixed by WORKING_DAYS order and
                    stays exactly as set in useForm's defaultValues below;
                    RHF submits untouched default fields as-is. */}

                <div className="flex flex-1 flex-wrap items-center gap-2">
                  <input
                    type="time"
                    aria-label={`${day} opening time`}
                    disabled={isClosed}
                    className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-400"
                    {...register(`working_hours.${index}.open` as const)}
                  />
                  <span className="text-sm text-slate-400">to</span>
                  <input
                    type="time"
                    aria-label={`${day} closing time`}
                    disabled={isClosed}
                    className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-400"
                    {...register(`working_hours.${index}.close` as const)}
                  />
                </div>

                <label className="flex shrink-0 items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    className="size-4 rounded border-slate-300"
                    {...register(`working_hours.${index}.closed` as const)}
                  />
                  Closed
                </label>

                {rowError ? (
                  <p role="alert" className="w-full text-xs text-red-600">
                    {rowError}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Map</h2>
        <Textarea
          label="Google Maps embed"
          rows={3}
          helpText='Paste the snippet from Google Maps "Share → Embed a map", or a bare maps.google.com URL.'
          error={errors.google_maps_embed?.message}
          {...register('google_maps_embed')}
        />
        {mapEmbedValue?.trim() ? (
          <p className={mapRecognized ? 'text-sm text-green-700' : 'text-sm text-amber-700'}>
            {mapRecognized
              ? '✓ Recognized as a Google Maps embed.'
              : 'Not recognized — the public map section will fall back to your address instead.'}
          </p>
        ) : null}
      </section>

      {banner ? (
        <p
          role="alert"
          className={banner.type === 'success' ? 'text-sm text-green-700' : 'text-sm text-red-600'}
        >
          {banner.message}
        </p>
      ) : null}

      <div>
        <Button type="submit" loading={isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}
