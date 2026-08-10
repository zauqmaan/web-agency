'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4), mirroring
// ServicesManager: this owns only what's post-specific — the row's markup and
// the add/edit modal — while search, category filtering and delete
// confirmation live in CrudList, backed by Server Actions.
//
// No onReorder: posts have no sort_order, they sort by published_at DESC, so
// CrudList renders a plain list rather than a drag handle that wouldn't stick.
import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ImageOff, Pencil, Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import CrudList from '@/components/dashboard/CrudList'
import PostFormModal from './PostFormModal'
import { deletePost } from '@/lib/actions/posts'
import type { Post } from '@/types/database'

/** published_at is stored anchored to UTC midnight (see resolvePublishedAt in
 *  lib/actions/posts.ts), so format in UTC too — a local-time format would
 *  show the previous day for anyone west of Greenwich. */
const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatPublishedAt(value: string | null): string | null {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return DATE_FORMAT.format(date)
}

function PostRow({
  post,
  onEdit,
  onDelete,
}: {
  post: Post
  onEdit: () => void
  onDelete: () => void
}) {
  const published = formatPublishedAt(post.published_at)

  return (
    <div className="flex w-full items-center gap-3">
      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100">
        {post.cover_image_url ? (
          <Image src={post.cover_image_url} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <ImageOff className="size-5 text-slate-300" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate font-medium text-slate-900">{post.title}</span>
          <Badge variant={post.is_published ? 'success' : 'neutral'} size="sm">
            {post.is_published ? 'Published' : 'Draft'}
          </Badge>
          {post.category ? (
            <Badge variant="neutral" size="sm">
              {post.category}
            </Badge>
          ) : null}
        </div>
        {published || post.author_name ? (
          <div className="mt-0.5 flex gap-3 text-xs text-slate-500">
            {published ? <span>{published}</span> : null}
            {post.author_name ? <span>{post.author_name}</span> : null}
          </div>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${post.title}`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${post.title}`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function BlogManager({ posts }: { posts: Post[] }) {
  const [formTarget, setFormTarget] = useState<Post | 'new' | null>(null)

  // Distinct categories, for the add/edit form's datalist suggestions —
  // CrudList computes its own copy for the filter dropdown internally.
  const categories = useMemo(() => {
    const set = new Set<string>()
    for (const post of posts) {
      if (post.category?.trim()) set.add(post.category.trim())
    }
    return Array.from(set).sort()
  }, [posts])

  return (
    <>
      <CrudList
        items={posts}
        renderRow={(post, { onDelete }) => (
          <PostRow post={post} onEdit={() => setFormTarget(post)} onDelete={onDelete} />
        )}
        onDelete={(post) => deletePost(post.id)}
        deleteTitle="Delete post?"
        getDeleteDescription={(post) => `"${post.title}" will be permanently removed.`}
        onAdd={() => setFormTarget('new')}
        addLabel="Add post"
        emptyMessage="No posts yet. Write your first one to get started."
        noMatchMessage="No posts match your search."
        search={{
          placeholder: 'Search posts…',
          predicate: (post, query) => {
            const q = query.toLowerCase()
            return (
              post.title.toLowerCase().includes(q) ||
              (post.excerpt?.toLowerCase().includes(q) ?? false) ||
              (post.author_name?.toLowerCase().includes(q) ?? false)
            )
          },
        }}
        filter={{
          label: 'Filter by category',
          allLabel: 'All categories',
          getValue: (post) => post.category,
        }}
      />

      {formTarget ? (
        <PostFormModal
          post={formTarget === 'new' ? null : formTarget}
          categories={categories}
          onClose={() => setFormTarget(null)}
        />
      ) : null}
    </>
  )
}
