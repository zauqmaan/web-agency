// Next 16: params is a Promise and must be awaited (CLAUDE.md §7).
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Badge from '@/components/ui/Badge'
import PostBody from '@/components/blog/PostBody'
import { formatPostDate, toDateTimeAttr } from '@/components/blog/postDate'
import CTASection from '@/components/sections/CTASection'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import {
  getBusinessData,
  getBusinessProfile,
  getPublishedPostBySlug,
  getPublishedPostSlugs,
  getSeoSettings,
} from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled, sectionVariant } from '@/templates'

/**
 * Pre-generate one path per published post — same reasoning as
 * /services/[slug]: this runs at build time, so it reads slugs cookie-lessly
 * (getPublishedPostSlugs), while the render below stays dynamic and refreshes
 * through revalidatePath.
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  // A template with the blog disabled has no post URLs to pre-render. The page
  // itself still gates independently below — this only avoids generating
  // params for routes that would 404 anyway.
  if (!isPageEnabled(getActiveTemplate(), 'blog')) return []
  const slugs = await getPublishedPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [post, business, seo] = await Promise.all([
    getPublishedPostBySlug(slug),
    getBusinessProfile(),
    getSeoSettings(),
  ])
  const name = business?.name?.trim() || 'Us'
  const path = `/blog/${slug}`

  if (!post) {
    return buildPageMetadata({ title: `Post | ${name}`, path, seo, business })
  }

  // seo_title/seo_description are the post's own overrides (see the SEO
  // section of PostFormModal); they win over the title/excerpt when set.
  //
  // `article` switches og:type to 'article'. Its date fallbacks deliberately
  // match buildArticleJsonLd's, so the OG tags and the BlogPosting JSON-LD on
  // this page can never disagree about when the post was published.
  const author = post.author_name?.trim()
  return buildPageMetadata({
    title: post.seo_title?.trim() || `${post.title} | ${name}`,
    description: post.seo_description?.trim() || post.excerpt?.trim() || undefined,
    path,
    seo,
    business,
    article: {
      publishedTime: post.published_at ?? post.created_at ?? undefined,
      modifiedTime: post.updated_at ?? post.published_at ?? undefined,
      authors: author ? [author] : undefined,
    },
  })
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'blog')) notFound()

  const { slug } = await params
  const [post, data] = await Promise.all([getPublishedPostBySlug(slug), getBusinessData()])
  if (!post) notFound()

  const colors = resolveColors(template, data.business)
  const heading = template.labels?.blog ?? 'Blog'
  const published = formatPostDate(post.published_at)
  const path = `/blog/${slug}`

  // No wrapping <main>: the (site) layout already provides one, so a second
  // here would nest two <main> landmarks on the page.
  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="text-sm font-medium text-primary underline underline-offset-2 transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          ← All {heading.toLowerCase()}
        </Link>

        <header className="mt-6 flex flex-col gap-4">
          {post.category?.trim() ? (
            <div>
              <Badge variant="accent">{post.category}</Badge>
            </div>
          ) : null}

          <h1 className="text-3xl leading-tight font-semibold text-text sm:text-4xl">
            {post.title}
          </h1>

          {published || post.author_name?.trim() ? (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text/60">
              {published ? (
                <time dateTime={toDateTimeAttr(post.published_at)}>{published}</time>
              ) : null}
              {published && post.author_name?.trim() ? <span aria-hidden="true">·</span> : null}
              {post.author_name?.trim() ? <span>By {post.author_name}</span> : null}
            </p>
          ) : null}

          {post.excerpt?.trim() ? (
            <p className="text-lg leading-relaxed text-text/75">{post.excerpt}</p>
          ) : null}
        </header>

        {post.cover_image_url ? (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg bg-text/5">
            <Image
              src={post.cover_image_url}
              alt={post.cover_image_alt?.trim() || ''}
              fill
              // The article column caps at max-w-3xl (48rem); below that the
              // image is full-bleed within the padded viewport.
              sizes="(min-width: 768px) 48rem, 100vw"
              className="object-cover"
              priority
            />
          </div>
        ) : null}

        <div className="mt-10">
          <PostBody content={post.content} />
        </div>
      </article>

      <CTASection
        data={data}
        colors={colors}
        images={template.images}
        variant={sectionVariant(template, 'cta', 'booking')}
      />

      <JsonLd data={buildArticleJsonLd(post, data.business, path)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: heading, path: '/blog' },
          { name: post.title, path },
        ])}
      />
    </>
  )
}
