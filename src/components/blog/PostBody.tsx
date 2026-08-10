// The rendered markdown body of a blog post.
//
// Safe for dangerouslySetInnerHTML because renderMarkdown() escapes the source
// before emitting any tags — see the security invariant at the top of
// src/lib/markdown.ts. Nothing else in this file may inject unescaped input.
import { renderMarkdown } from '@/lib/markdown'
import { PROSE_STRUCTURE, PROSE_BRAND_COLORS } from '@/lib/prose'
import { cn } from '@/lib/utils'

export default function PostBody({ content }: { content: string | null }) {
  const html = renderMarkdown(content)

  // A post with no body still renders its header and cover image rather than
  // an empty <div> (CLAUDE.md §6, handle empty data gracefully).
  if (!html) return null

  return (
    <div
      className={cn(PROSE_STRUCTURE, PROSE_BRAND_COLORS)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
