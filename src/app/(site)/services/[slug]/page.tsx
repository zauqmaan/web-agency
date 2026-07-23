// Next 16: params is a Promise and must be awaited (CLAUDE.md §7).
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServiceDetail from '@/components/sections/ServiceDetail'
import { resolveColors } from '@/lib/colors'
import { buildPageMetadata } from '@/lib/seo'
import {
  getBusinessData,
  getBusinessProfile,
  getPublishedServiceSlugs,
  getSeoSettings,
} from '@/lib/supabase/server'
import { getActiveTemplate } from '@/templates'

/**
 * Pre-generate one path per published service. This runs at build time, so it
 * reads slugs cookie-lessly (getPublishedServiceSlugs). The page render below
 * still uses getBusinessData(), which is cookie-based and therefore dynamic —
 * the whole content site is dynamic by design and refreshes through
 * revalidatePath, so this list enumerates the known slugs without pinning the
 * render to build time.
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await getPublishedServiceSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [data, business, seo] = await Promise.all([
    getBusinessData(),
    getBusinessProfile(),
    getSeoSettings(),
  ])
  const service = data.services.find((candidate) => candidate.slug === slug)
  const name = business?.name?.trim() || 'Us'

  if (!service) {
    return buildPageMetadata({ title: `Service | ${name}`, seo })
  }

  return buildPageMetadata({
    title: `${service.title} | ${name}`,
    description: service.description?.trim() || service.long_description?.trim() || undefined,
    seo,
  })
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const data = await getBusinessData()

  const service = data.services.find((candidate) => candidate.slug === slug)
  if (!service) notFound()

  const template = getActiveTemplate()
  const colors = resolveColors(template, data.business)

  // No wrapping <main>: the (site) layout already provides one, so a second here
  // would nest two <main> landmarks on the page.
  return (
    <ServiceDetail
      // ServiceDetail takes the standard section props, which give it no way
      // to name *which* service — so narrowing to the resolved one is this
      // page's job. See the note at the top of ServiceDetail.
      data={{ ...data, services: [service] }}
      colors={colors}
      variant="default"
      label={template.labels?.services ? `All ${template.labels.services}` : 'All services'}
    />
  )
}
