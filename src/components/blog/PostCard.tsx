// One post in the /blog grid.
//
// Not a section component: it takes explicit props rather than the
// { data, colors, variant, label, images } contract in CLAUDE.md §4. That
// contract governs components the home-page renderer can select from a
// template's homeSections, and blog is not a SectionType — posts aren't in
// SiteData, and putting them there would make every page on the site fetch
// posts it never renders. This is a page-level building block, like the
// dashboard's row components.
import Link from 'next/link'
import Image from 'next/image'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { formatPostDate, toDateTimeAttr } from './postDate'
import type { Post } from '@/types/database'

export default function PostCard({ post }: { post: Post }) {
  const published = formatPostDate(post.published_at)
  const href = `/blog/${post.slug}`

  // `relative` is what the stretched link below anchors to — Card's own
  // classes don't set a positioning context.
  return (
    <Card as="article" padding="none" interactive className="relative flex h-full flex-col">
      {post.cover_image_url ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-text/5">
          <Image
            src={post.cover_image_url}
            // Empty alt when the client gave none: the card's heading directly
            // below already names the post, so a duplicate description is
            // noise to a screen reader (CLAUDE.md §6).
            alt={post.cover_image_alt?.trim() || ''}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col gap-3 p-6">
        {post.category?.trim() ? (
          <div>
            <Badge variant="accent">{post.category}</Badge>
          </div>
        ) : null}

        <h2 className="text-xl leading-snug font-semibold text-text">
          {/* Stretched link: the whole card is the hit target, but only the
              title text is in the accessibility tree as the link name. */}
          <Link
            href={href}
            className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {post.title}
          </Link>
        </h2>

        {post.excerpt?.trim() ? (
          <p className="line-clamp-3 text-sm leading-relaxed text-text/70">{post.excerpt}</p>
        ) : null}

        {published || post.author_name?.trim() ? (
          <p className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-text/60">
            {published ? <time dateTime={toDateTimeAttr(post.published_at)}>{published}</time> : null}
            {published && post.author_name?.trim() ? <span aria-hidden="true">·</span> : null}
            {post.author_name?.trim() ? <span>{post.author_name}</span> : null}
          </p>
        ) : null}
      </div>
    </Card>
  )
}
