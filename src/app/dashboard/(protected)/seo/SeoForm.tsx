'use client'

// Mirrors SettingsForm.tsx's pattern (RHF + zodResolver for instant feedback,
// the Server Action is the real gate — CLAUDE.md §4), plus per-page live
// character counters and Google-style previews — recomputed on every
// keystroke via watch(), same as SettingsForm's contrast audit.
import { useState } from 'react'
import { useForm, Controller, type UseFormRegisterReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { updateSeoSettings } from '@/lib/actions/seo'
import { seoSettingsSchema } from '@/lib/validation'
import { cn } from '@/lib/utils'
import type { SeoSettings } from '@/types/database'

type SeoFormValues = z.infer<typeof seoSettingsSchema>

// Google's practical rendering limits — a guideline for the live counter
// below, not a validation rule. Google truncates a long title in the SERP,
// it doesn't reject one, so the schema itself only enforces generous safety
// caps (see validation.ts) and never blocks Save over these numbers.
const TITLE_RECOMMENDED_MAX = 60
const DESCRIPTION_RECOMMENDED_MAX = 160

function CharCounter({ value, max }: { value: string; max: number }) {
  const length = value.length
  return (
    <span className={cn('text-xs tabular-nums', length > max ? 'text-amber-600' : 'text-slate-400')}>
      {length} / {max}
    </span>
  )
}

/** Approximates a Google SERP result closely enough to show what's likely to
 *  get truncated — not a pixel-accurate clone, since Google's own rendering
 *  changes too often for that to be worth chasing. */
function GooglePreview({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}) {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://yoursite.com').replace(/\/+$/, '')
  let host = siteUrl
  try {
    host = new URL(siteUrl).hostname
  } catch {
    // NEXT_PUBLIC_SITE_URL unset or invalid (local dev) — show the raw value.
  }

  return (
    <div className="rounded-md border border-slate-200 bg-white p-4">
      <p className="truncate text-sm text-[#202124]">
        {host}
        {path === '/' ? '' : path}
      </p>
      <p className="mt-1 truncate text-lg text-[#1a0dab]">{title.trim() || 'Untitled page'}</p>
      <p className="mt-1 line-clamp-2 text-sm text-[#4d5156]">
        {description.trim() ||
          'No description set — search engines will generate one from the page content.'}
      </p>
    </div>
  )
}

function PageSeoSection({
  label,
  path,
  title,
  description,
  titleProps,
  descriptionProps,
  titleError,
  descriptionError,
  children,
}: {
  label: string
  path: string
  title: string
  description: string
  titleProps: UseFormRegisterReturn
  descriptionProps: UseFormRegisterReturn
  titleError?: string
  descriptionError?: string
  /** Extra fields specific to one page — only Home has keywords. */
  children?: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-slate-900">{label}</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div>
            <Input label="Title" error={titleError} {...titleProps} />
            <div className="mt-1 flex justify-end">
              <CharCounter value={title} max={TITLE_RECOMMENDED_MAX} />
            </div>
          </div>
          <div>
            <Textarea label="Description" rows={3} error={descriptionError} {...descriptionProps} />
            <div className="mt-1 flex justify-end">
              <CharCounter value={description} max={DESCRIPTION_RECOMMENDED_MAX} />
            </div>
          </div>
          {children}
        </div>
        <GooglePreview title={title} description={description} path={path} />
      </div>
    </section>
  )
}

export default function SeoForm({ seo }: { seo: SeoSettings | null }) {
  const {
    register,
    handleSubmit,
    setError,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SeoFormValues>({
    resolver: zodResolver(seoSettingsSchema),
    defaultValues: {
      home_title: seo?.home_title ?? '',
      home_description: seo?.home_description ?? '',
      home_keywords: seo?.home_keywords?.join(', ') ?? '',
      about_title: seo?.about_title ?? '',
      about_description: seo?.about_description ?? '',
      services_title: seo?.services_title ?? '',
      services_description: seo?.services_description ?? '',
      contact_title: seo?.contact_title ?? '',
      contact_description: seo?.contact_description ?? '',
      og_image_url: seo?.og_image_url ?? '',
      google_site_verification: seo?.google_site_verification ?? '',
      google_analytics_id: seo?.google_analytics_id ?? '',
    },
  })

  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const [
    rawHomeTitle,
    rawHomeDescription,
    rawAboutTitle,
    rawAboutDescription,
    rawServicesTitle,
    rawServicesDescription,
    rawContactTitle,
    rawContactDescription,
  ] = watch([
    'home_title',
    'home_description',
    'about_title',
    'about_description',
    'services_title',
    'services_description',
    'contact_title',
    'contact_description',
  ])
  // optionalText()'s .optional() makes these string | undefined at the type
  // level, even though defaultValues always supplies '' — RHF never actually
  // leaves a text input undefined at runtime.
  const homeTitle = rawHomeTitle ?? ''
  const homeDescription = rawHomeDescription ?? ''
  const aboutTitle = rawAboutTitle ?? ''
  const aboutDescription = rawAboutDescription ?? ''
  const servicesTitle = rawServicesTitle ?? ''
  const servicesDescription = rawServicesDescription ?? ''
  const contactTitle = rawContactTitle ?? ''
  const contactDescription = rawContactDescription ?? ''

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = await updateSeoSettings(values)

    if (result.success) {
      setBanner({ type: 'success', message: 'SEO settings saved.' })
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof SeoFormValues, { message })
      }
    }
    setBanner({ type: 'error', message: result.error ?? 'Please check the form and try again.' })
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <PageSeoSection
        label="Home page"
        path="/"
        title={homeTitle}
        description={homeDescription}
        titleProps={register('home_title')}
        descriptionProps={register('home_description')}
        titleError={errors.home_title?.message}
        descriptionError={errors.home_description?.message}
      >
        <Input
          label="Keywords"
          helpText="Comma-separated. Only the home page carries keywords — search engines mostly ignore this, but a handful still use it."
          error={errors.home_keywords?.message}
          {...register('home_keywords')}
        />
      </PageSeoSection>

      <PageSeoSection
        label="About page"
        path="/about"
        title={aboutTitle}
        description={aboutDescription}
        titleProps={register('about_title')}
        descriptionProps={register('about_description')}
        titleError={errors.about_title?.message}
        descriptionError={errors.about_description?.message}
      />

      <PageSeoSection
        label="Services page"
        path="/services"
        title={servicesTitle}
        description={servicesDescription}
        titleProps={register('services_title')}
        descriptionProps={register('services_description')}
        titleError={errors.services_title?.message}
        descriptionError={errors.services_description?.message}
      />

      <PageSeoSection
        label="Contact page"
        path="/contact"
        title={contactTitle}
        description={contactDescription}
        titleProps={register('contact_title')}
        descriptionProps={register('contact_description')}
        titleError={errors.contact_title?.message}
        descriptionError={errors.contact_description?.message}
      />

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Social preview image</h2>
        <p className="text-sm text-slate-500">
          Shown when a page is shared on social media (Open Graph / Twitter cards). Falls back to
          each page&rsquo;s own content if left empty.
        </p>
        <Controller
          control={control}
          name="og_image_url"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <ImageUpload
                entityType="seo"
                label="OG image"
                requireAlt={false}
                value={field.value ? { url: field.value, alt: '' } : null}
                onChange={(next) => field.onChange(next?.url ?? '')}
              />
              {errors.og_image_url ? (
                <p role="alert" className="text-sm text-red-600">
                  {errors.og_image_url.message}
                </p>
              ) : null}
            </div>
          )}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Google</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Site verification"
            helpText="The content value from Google Search Console's HTML tag verification method."
            error={errors.google_site_verification?.message}
            {...register('google_site_verification')}
          />
          <Input
            label="Analytics ID"
            placeholder="G-XXXXXXXXXX"
            error={errors.google_analytics_id?.message}
            {...register('google_analytics_id')}
          />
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
        <Button type="submit" loading={isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}
