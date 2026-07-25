'use client'

// Same RHF + zodResolver + Server Action pattern as BusinessForm. Colour and
// image fields are controlled (Controller), so they can drive components that
// don't fit register()'s uncontrolled-ref model (a swatch + text pair, an
// upload-then-commit widget) — everything else still uses register directly.
import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import ColorPicker from '@/components/dashboard/ColorPicker'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { updateBusinessSettings } from '@/lib/actions/settings'
import { businessSettingsSchema } from '@/lib/validation'
import { auditPalette, isValidHexColor, DEFAULT_BRAND_COLORS } from '@/lib/colors'
import type { Business } from '@/types/database'
import type { TemplateConfig } from '@/types/template'

type SettingsFormValues = z.infer<typeof businessSettingsSchema>

export default function SettingsForm({
  business,
  template,
}: {
  business: Business
  template: TemplateConfig
}) {
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(businessSettingsSchema),
    defaultValues: {
      logo_url: business.logo_url ?? '',
      favicon_url: business.favicon_url ?? '',
      primary_color: business.primary_color ?? template.colors.primary,
      secondary_color: business.secondary_color ?? template.colors.secondary,
      accent_color: business.accent_color ?? template.colors.accent,
      background_color: business.background_color ?? template.colors.background,
      text_color: business.text_color ?? template.colors.text,
      facebook_url: business.facebook_url ?? '',
      instagram_url: business.instagram_url ?? '',
      twitter_url: business.twitter_url ?? '',
      linkedin_url: business.linkedin_url ?? '',
      youtube_url: business.youtube_url ?? '',
      tiktok_url: business.tiktok_url ?? '',
    },
  })

  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  // Live — recomputes on every keystroke/swatch pick, before Save even exists.
  const [primary, secondary, accent, background, text] = watch([
    'primary_color',
    'secondary_color',
    'accent_color',
    'background_color',
    'text_color',
  ])
  const pairings = auditPalette({
    primary: primary || DEFAULT_BRAND_COLORS.primary,
    secondary: secondary || DEFAULT_BRAND_COLORS.secondary,
    accent: accent || DEFAULT_BRAND_COLORS.accent,
    background: background || DEFAULT_BRAND_COLORS.background,
    text: text || DEFAULT_BRAND_COLORS.text,
  })
  const failing = pairings.filter((pairing) => !pairing.passes).length

  // Same live-recompute as the contrast audit above, so an unparseable colour
  // shows its error — and disables Save — the moment it's typed, rather than
  // only after a submit attempt discovers it via the schema.
  function liveColorError(value: string, submitError?: string): string | undefined {
    if (value !== '' && !isValidHexColor(value)) {
      return 'Enter a valid hex colour, e.g. #1D4ED8.'
    }
    return submitError
  }
  const anyColorInvalid = [primary, secondary, accent, background, text].some(
    (value) => value !== '' && !isValidHexColor(value)
  )

  function handleReset() {
    setValue('primary_color', template.colors.primary, { shouldDirty: true })
    setValue('secondary_color', template.colors.secondary, { shouldDirty: true })
    setValue('accent_color', template.colors.accent, { shouldDirty: true })
    setValue('background_color', template.colors.background, { shouldDirty: true })
    setValue('text_color', template.colors.text, { shouldDirty: true })
  }

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = await updateBusinessSettings(values)

    if (result.success) {
      setBanner({ type: 'success', message: 'Settings saved.' })
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof SettingsFormValues, { message })
      }
    }
    setBanner({ type: 'error', message: result.error ?? 'Please check the form and try again.' })
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Logo &amp; favicon</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <Controller
            control={control}
            name="logo_url"
            render={({ field }) => (
              <ImageUpload
                entityType="business/logo"
                label="Logo"
                requireAlt={false}
                value={field.value ? { url: field.value, alt: '' } : null}
                onChange={(next) => field.onChange(next?.url ?? '')}
              />
            )}
          />
          <Controller
            control={control}
            name="favicon_url"
            render={({ field }) => (
              <ImageUpload
                entityType="business/favicon"
                label="Favicon"
                requireAlt={false}
                value={field.value ? { url: field.value, alt: '' } : null}
                onChange={(next) => field.onChange(next?.url ?? '')}
              />
            )}
          />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Brand colours</h2>
          <Button type="button" variant="outline" size="sm" onClick={handleReset}>
            Reset to template defaults
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Controller
            control={control}
            name="primary_color"
            render={({ field }) => (
              <ColorPicker
                label="Primary"
                error={liveColorError(field.value, errors.primary_color?.message)}
                {...field}
              />
            )}
          />
          <Controller
            control={control}
            name="secondary_color"
            render={({ field }) => (
              <ColorPicker
                label="Secondary"
                error={liveColorError(field.value, errors.secondary_color?.message)}
                {...field}
              />
            )}
          />
          <Controller
            control={control}
            name="accent_color"
            render={({ field }) => (
              <ColorPicker
                label="Accent"
                error={liveColorError(field.value, errors.accent_color?.message)}
                {...field}
              />
            )}
          />
          <Controller
            control={control}
            name="background_color"
            render={({ field }) => (
              <ColorPicker
                label="Background"
                error={liveColorError(field.value, errors.background_color?.message)}
                {...field}
              />
            )}
          />
          <Controller
            control={control}
            name="text_color"
            render={({ field }) => (
              <ColorPicker
                label="Text"
                error={liveColorError(field.value, errors.text_color?.message)}
                {...field}
              />
            )}
          />
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-900">WCAG AA contrast</p>
            <Badge variant={failing === 0 ? 'success' : 'error'}>
              {failing === 0 ? `${pairings.length}/${pairings.length} pass` : `${failing} failing`}
            </Badge>
          </div>
          <ul className="text-sm">
            {pairings.map((pairing) => (
              <li key={pairing.label} className="flex items-baseline justify-between gap-3 py-1">
                <span className="text-slate-600">{pairing.label}</span>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <span className="font-mono text-xs text-slate-500">
                    {pairing.ratio === null ? 'unparseable' : `${pairing.ratio.toFixed(2)}:1`}
                  </span>
                  <Badge variant={pairing.passes ? 'success' : 'error'} size="sm">
                    {pairing.passes ? 'AA' : 'fails AA'}
                  </Badge>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Social links</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Facebook" error={errors.facebook_url?.message} {...register('facebook_url')} />
          <Input
            label="Instagram"
            error={errors.instagram_url?.message}
            {...register('instagram_url')}
          />
          <Input label="Twitter / X" error={errors.twitter_url?.message} {...register('twitter_url')} />
          <Input label="LinkedIn" error={errors.linkedin_url?.message} {...register('linkedin_url')} />
          <Input label="YouTube" error={errors.youtube_url?.message} {...register('youtube_url')} />
          <Input label="TikTok" error={errors.tiktok_url?.message} {...register('tiktok_url')} />
        </div>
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
        <Button type="submit" loading={isSubmitting} disabled={anyColorInvalid}>
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}
