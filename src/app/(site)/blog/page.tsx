// Next 16: searchParams is a Promise and must be awaited (CLAUDE.md §7).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import CTASection from '@/components/sections/CTASection'
import PostCard from '@/components/blog/PostCard'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import {
  POSTS_PER_PAGE,
  getBusinessData,
  getBusinessProfile,
  getPublishedPosts,
  getSeoSettings,
} from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled, sectionVariant } from '@/templates'

/** '2' -> 2, and anything else (absent, '0', 'abc', '-1') -> 1, so a
 *  hand-edited query string can't produce a negative range or a crash. */
function parsePage(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value
  const parsed = Number.parseInt(raw ?? '1', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  const template = getActiveTemplate()
  const [{ page: pageParam }, business, seo] = await Promise.all([
    searchParams,
    getBusinessProfile(),
    getSeoSettings(),
  ])
  const name = business?.name?.trim() || 'Us'
  // A law firm's "Insights" wording lives in labels.blog; a template without a
  // rename falls back to the generic word. Same pattern as labels.services.
  const heading = template.labels?.blog ?? 'Blog'
  const page = parsePage(pageParam)

  // Page 2+ canonicalises to itself, not to /blog. Pointing every page at
  // page 1 tells Google not to index the rest, which would strand the older
  // posts that only appear there. The page number is in the title for the same
  // reason — otherwise every page is a duplicate title.
  return buildPageMetadata({
    title: page > 1 ? `${heading} — Page ${page} | ${name}` : `${heading} | ${name}`,
    description: `News, updates and articles from ${name}.`,
    path: page > 1 ? `/blog?page=${page}` : '/blog',
    seo,
    business,
  })
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'blog')) notFound()

  const page = parsePage((await searchParams).page)
  const [{ posts, total }, data] = await Promise.all([getPublishedPosts(page), getBusinessData()])

  const colors = resolveColors(template, data.business)
  const heading = template.labels?.blog ?? 'Blog'
  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE))

  // Page 5 of a 3-page blog is a dead end, not an empty list — 404 it so a
  // stale link or a crawler guessing page numbers gets a real answer. Page 1
  // is exempt: an empty blog legitimately has one empty page.
  if (page > totalPages && page > 1) notFound()

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-text sm:text-4xl">{heading}</h1>

        {posts.length === 0 ? (
          <p className="mt-8 rounded-lg border border-dashed border-text/20 p-12 text-center text-text/60">
            No posts yet. Check back soon.
          </p>
        ) : (
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id} className="flex">
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        )}

        {totalPages > 1 ? (
          <nav aria-label="Blog pages" className="mt-12 flex items-center justify-between gap-4">
            {/* Plain links, not buttons: pagination is navigation, so it must
                work without JS and be openable in a new tab. */}
            {page > 1 ? (
              <Link
                href={page === 2 ? '/blog' : `/blog?page=${page - 1}`}
                rel="prev"
                className="rounded-md border border-text/20 px-4 py-2 text-sm font-medium text-text transition hover:bg-text/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                ← Newer posts
              </Link>
            ) : (
              <span />
            )}

            <span className="text-sm text-text/60">
              Page {page} of {totalPages}
            </span>

            {page < totalPages ? (
              <Link
                href={`/blog?page=${page + 1}`}
                rel="next"
                className="rounded-md border border-text/20 px-4 py-2 text-sm font-medium text-text transition hover:bg-text/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Older posts →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        ) : null}
      </section>

      <CTASection
        data={data}
        colors={colors}
        images={template.images}
        variant={sectionVariant(template, 'cta', 'booking')}
      />

      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: heading, path: '/blog' },
        ])}
      />
    </>
  )
}
