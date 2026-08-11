// Next 16: params is a Promise and must be awaited (CLAUDE.md §7).
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProjectDetail from '@/components/sections/ProjectDetail'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import {
  getBusinessData,
  getBusinessProfile,
  getPublishedProjectSlugs,
  getSeoSettings,
} from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled } from '@/templates'

/**
 * Pre-generate one path per published project. Both this and the render below
 * read cookie-lessly under anon RLS, so both see exactly the published set — a
 * drafted project is absent from data.projects and notFound()s here rather
 * than rendering a live page for whoever happens to be logged in.
 *
 * A slug not in this list still renders on demand; the list is a prerender
 * hint, not an allowlist.
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await getPublishedProjectSlugs()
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
  const project = data.projects.find((candidate) => candidate.slug === slug)
  const name = business?.name?.trim() || 'Us'
  const path = `/projects/${slug}`

  if (!project) {
    return buildPageMetadata({ title: `Project | ${name}`, path, seo, business })
  }

  return buildPageMetadata({
    title: `${project.title} | ${name}`,
    description: project.description?.trim() || project.long_description?.trim() || undefined,
    path,
    seo,
    business,
  })
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'projects')) notFound()

  const { slug } = await params
  const data = await getBusinessData()

  const project = data.projects.find((candidate) => candidate.slug === slug)
  if (!project) notFound()

  const colors = resolveColors(template, data.business)
  const projectsLabel = template.labels?.projects ?? 'Projects'
  const path = `/projects/${slug}`

  // No wrapping <main>: the (site) layout already provides one, so a second
  // here would nest two <main> landmarks on the page.
  return (
    <>
      <ProjectDetail
        // ProjectDetail takes the standard section props, which give it no way
        // to name *which* project — so narrowing to the resolved one is this
        // page's job. Same arrangement as /services/[slug].
        data={{ ...data, projects: [project] }}
        colors={colors}
        variant="default"
        label={`All ${projectsLabel.toLowerCase()}`}
        images={template.images}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: projectsLabel, path: '/projects' },
          { name: project.title, path },
        ])}
      />
    </>
  )
}
