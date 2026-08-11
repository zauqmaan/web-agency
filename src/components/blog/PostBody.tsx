// The rendered body of a blog post.
//
// Two storage formats live in posts.content, and this is where they are told
// apart (see parseRichContent in src/lib/richtext.ts):
//
//   - rich    — a document tree from the editor, rendered by RichText into
//               React elements. No HTML string is involved at any point.
//   - markdown — a post written before the editor existed. Still rendered by
//               renderMarkdown(), which is safe for dangerouslySetInnerHTML
//               because it escapes the source before emitting any tags (see
//               the security invariant at the top of src/lib/markdown.ts).
//               Opening such a post in the dashboard converts it; nothing is
//               rewritten until an author saves it.
//
// The markdown branch is the only remaining dangerouslySetInnerHTML in the
// blog path. Do not add another.
import RichText from '@/components/blog/RichText'
import { renderMarkdown } from '@/lib/markdown'
import { parseRichContent } from '@/lib/richtext'
import { PROSE_STRUCTURE, PROSE_BRAND_COLORS } from '@/lib/prose'
import { cn } from '@/lib/utils'

export default function PostBody({ content }: { content: string | null }) {
  const parsed = parseRichContent(content)

  // A post with no body still renders its header and cover image rather than
  // an empty <div> (CLAUDE.md §6, handle empty data gracefully).
  if (parsed.kind === 'empty') return null

  const className = cn(PROSE_STRUCTURE, PROSE_BRAND_COLORS)

  if (parsed.kind === 'rich') {
    return (
      <div className={className}>
        <RichText doc={parsed.doc} />
      </div>
    )
  }

  const html = renderMarkdown(parsed.source)
  if (!html) return null

  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
