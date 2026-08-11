/**
 * The rich-text document contract: what a blog post body may contain.
 *
 * posts.content holds a TipTap document as JSON (in the same TEXT column
 * migration 0004 set aside for exactly this — see its header note). JSON
 * rather than HTML on purpose:
 *
 *   - No untrusted HTML ever exists. The editor emits a typed node tree, the
 *     server validates it against the allowlists below, and RichText.tsx
 *     renders it by walking that tree and returning React elements. There is
 *     no dangerouslySetInnerHTML anywhere in the rich-text path, so there is
 *     no sanitiser allowlist to get subtly wrong.
 *   - CTA buttons re-theme per deployment. Stored HTML would bake styling in
 *     at write time; a CTA is stored as { label, href } and rendered through
 *     bg-primary, so every client's brand colours apply (CLAUDE.md §5).
 *
 * Posts written before the editor existed hold markdown in the same column.
 * parseRichContent() below tells the two apart, and nothing here rewrites
 * them — see PostBody.tsx.
 *
 * This module is shared by the server validator and both renderers, so the
 * allowlists cannot drift between what is accepted and what is displayed.
 */

// Schemes a link or CTA may point at — relative paths, in-page anchors,
// http(s), mailto. Reused from the markdown renderer rather than re-written,
// so the two paths cannot diverge on what counts as a hostile href.
import { isSafeHref } from './markdown'

export { isSafeHref }

/** A formatting mark on a run of text. */
export interface RichMark {
  type: string
  attrs?: Record<string, unknown>
}

/** One node of the document tree. Text nodes carry `text`; everything else
 *  carries `content`. */
export interface RichNode {
  type: string
  attrs?: Record<string, unknown>
  content?: RichNode[]
  marks?: RichMark[]
  text?: string
}

export interface RichDoc {
  type: 'doc'
  content?: RichNode[]
}

/** Block and inline nodes the editor may produce. A node outside this set is
 *  a validation failure, not something to render-and-hope. */
export const ALLOWED_NODES = [
  'doc',
  'paragraph',
  'heading',
  'bulletList',
  'orderedList',
  'listItem',
  'blockquote',
  'codeBlock',
  'horizontalRule',
  'hardBreak',
  'text',
  'cta',
] as const

/** Marks the toolbar can apply. `link` is the only one carrying a URL, and it
 *  is scheme-checked in both the validator and the renderer. */
export const ALLOWED_MARKS = [
  'bold',
  'italic',
  'underline',
  'strike',
  'code',
  'highlight',
  'link',
] as const

/** Headings stop at 3: a post body sits under the page's <h1>, so h1 inside
 *  the body would compete with the post title for the document outline. The
 *  toolbar's "H1" button maps to level 2 for that reason. */
export const MIN_HEADING_LEVEL = 2
export const MAX_HEADING_LEVEL = 4

/** Bounds on the tree itself, so a hand-crafted POST can't wedge the renderer.
 *  Server Actions are reachable by direct request (CLAUDE.md §4), so "the
 *  editor would never produce that" is not a guarantee. */
const MAX_DEPTH = 12
const MAX_NODES = 5000
const MAX_TEXT_LENGTH = 100_000

/** Serialized document size cap, applied before any JSON.parse. */
export const MAX_CONTENT_BYTES = 400_000

export interface RichValidationResult {
  ok: boolean
  /** Human-readable reason, for the Zod issue message. */
  error?: string
  doc?: RichDoc
}

function isAllowedNode(type: string): boolean {
  return (ALLOWED_NODES as readonly string[]).includes(type)
}

function isAllowedMark(type: string): boolean {
  return (ALLOWED_MARKS as readonly string[]).includes(type)
}

/**
 * Walk the tree, rejecting anything outside the allowlists. Returns the first
 * problem found rather than a list — the editor cannot produce an invalid
 * document, so any failure here is either a bug or a hand-made request, and
 * neither benefits from an itemised report.
 */
function validateNode(
  node: unknown,
  depth: number,
  counters: { nodes: number; text: number }
): string | null {
  if (depth > MAX_DEPTH) return 'Content is nested too deeply.'
  if (typeof node !== 'object' || node === null) return 'Malformed content node.'

  counters.nodes += 1
  if (counters.nodes > MAX_NODES) return 'Content has too many elements.'

  const candidate = node as RichNode

  if (typeof candidate.type !== 'string' || !isAllowedNode(candidate.type)) {
    return `Unsupported content type: ${String(candidate.type)}.`
  }

  if (candidate.type === 'text') {
    if (typeof candidate.text !== 'string') return 'Text node is missing its text.'
    counters.text += candidate.text.length
    if (counters.text > MAX_TEXT_LENGTH) return 'Content is too long.'
  }

  if (candidate.marks !== undefined) {
    if (!Array.isArray(candidate.marks)) return 'Malformed formatting.'
    for (const mark of candidate.marks) {
      if (typeof mark !== 'object' || mark === null) return 'Malformed formatting.'
      const markType = (mark as RichMark).type
      if (typeof markType !== 'string' || !isAllowedMark(markType)) {
        return `Unsupported formatting: ${String(markType)}.`
      }
      if (markType === 'link') {
        const href = (mark as RichMark).attrs?.href
        // An empty/absent href is tolerated (the renderer drops the anchor);
        // a present-but-hostile one is not, so it can't be stored at all.
        if (typeof href === 'string' && href !== '' && !isSafeHref(href)) {
          return 'A link points somewhere that is not allowed.'
        }
      }
    }
  }

  if (candidate.type === 'cta') {
    const href = candidate.attrs?.href
    if (typeof href !== 'string' || href === '') return 'A button is missing its link.'
    if (!isSafeHref(href)) return 'A button points somewhere that is not allowed.'
    const label = candidate.attrs?.label
    if (typeof label !== 'string' || label.trim() === '') return 'A button is missing its label.'
    if (label.length > 120) return 'A button label is too long.'
  }

  if (candidate.content !== undefined) {
    if (!Array.isArray(candidate.content)) return 'Malformed content.'
    for (const child of candidate.content) {
      const error = validateNode(child, depth + 1, counters)
      if (error) return error
    }
  }

  return null
}

/**
 * Parse and validate a serialized rich-text document. The single gate every
 * write goes through — see buildPostSchema() in lib/validation.ts.
 */
export function validateRichContent(raw: string): RichValidationResult {
  if (raw.trim() === '') return { ok: true }
  if (raw.length > MAX_CONTENT_BYTES) return { ok: false, error: 'Content is too long.' }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return { ok: false, error: 'Content could not be read.' }
  }

  if (typeof parsed !== 'object' || parsed === null || (parsed as RichNode).type !== 'doc') {
    return { ok: false, error: 'Content is not a valid document.' }
  }

  const error = validateNode(parsed, 0, { nodes: 0, text: 0 })
  if (error) return { ok: false, error }

  return { ok: true, doc: parsed as RichDoc }
}

/** What posts.content turned out to hold. */
export type ParsedContent =
  | { kind: 'empty' }
  | { kind: 'rich'; doc: RichDoc }
  | { kind: 'markdown'; source: string }

/**
 * Tell a rich document from a legacy markdown body.
 *
 * Posts written before the editor shipped hold markdown in this column, and
 * they keep rendering exactly as they always did — there is no data migration
 * and nothing is rewritten behind the author's back. Opening one in the
 * editor converts it (see RichTextEditor), so a post upgrades the first time
 * it is edited and saved, and not before.
 *
 * The check is deliberately strict rather than "starts with {": a markdown
 * post that happens to open with a brace should fall through to markdown, not
 * fail as broken JSON.
 */
export function parseRichContent(raw: string | null): ParsedContent {
  const value = raw?.trim() ?? ''
  if (value === '') return { kind: 'empty' }
  if (!value.startsWith('{')) return { kind: 'markdown', source: raw ?? '' }

  const result = validateRichContent(value)
  if (result.ok && result.doc) return { kind: 'rich', doc: result.doc }

  // Parsed as JSON but isn't a document we recognise — treat as markdown so
  // the body still renders as *something* rather than vanishing.
  return { kind: 'markdown', source: raw ?? '' }
}

/** The alignment class for a block, or undefined for the default (left). */
export function alignmentClass(attrs: Record<string, unknown> | undefined): string | undefined {
  const align = attrs?.textAlign
  if (align === 'center') return 'text-center'
  if (align === 'right') return 'text-right'
  return undefined
}
