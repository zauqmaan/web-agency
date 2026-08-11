/**
 * Minimal markdown → HTML renderer for blog post bodies (posts.content).
 *
 * Deliberately hand-rolled rather than pulling in react-markdown/marked: the
 * dashboard's live preview and the public blog page must render through the
 * *same* function or the preview silently drifts from what visitors see, and
 * this subset is small enough that one shared function beats a dependency.
 *
 * SECURITY INVARIANT — the whole file depends on this: escapeHtml() runs over
 * the raw source *first*, before any markdown transform. Every `<`, `>`, `&`,
 * `"` and `'` in author input is therefore already an entity by the time we
 * start emitting tags, so no author-supplied HTML can ever reach the output
 * and the result is safe for dangerouslySetInnerHTML. Do not "optimise" the
 * escape to run later, and do not add a raw-HTML passthrough.
 *
 * Supported: headings (#..######), **bold**, *italic*, `code`, fenced code
 * blocks, [links](url), unordered/ordered lists, > blockquotes, --- rules,
 * and paragraphs.
 *
 * Not supported, on purpose:
 *   - Images. CLAUDE.md §6 requires next/image with explicit sizes everywhere,
 *     which a raw HTML string can't express. The cover image is its own
 *     column/field instead.
 *   - Raw HTML, tables, footnotes, reference links, nested lists.
 *   - `_italic_` — underscores stay literal so snake_case survives intact.
 */

/** Schemes a [link](…) may point at. Anything else (javascript:, data:, …)
 *  renders as plain text, so a hostile href can't be produced even by an
 *  authenticated author. */
export function isSafeHref(href: string): boolean {
  if (href.startsWith('/') && !href.startsWith('//')) return true
  if (href.startsWith('#')) return true
  return /^(https?:\/\/|mailto:)/i.test(href)
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Inline formatting for one already-escaped chunk of text.
 *
 * Code spans are split out first and left untouched, so `**not bold**` inside
 * backticks stays literal — the usual markdown precedence.
 */
function renderInline(escaped: string): string {
  const parts = escaped.split('`')

  return parts
    .map((part, i) => {
      // Odd indices sit between a matched pair of backticks. An unmatched
      // trailing backtick leaves a final even part, which formats normally.
      if (i % 2 === 1) return `<code>${part}</code>`

      return (
        part
          // Links before emphasis: a [text](url) label may itself be bold.
          .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, href: string) =>
            isSafeHref(href)
              ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
              : match
          )
          // Bold before italic, so ** isn't consumed as two single *.
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.+?)\*/g, '<em>$1</em>')
      )
    })
    .join('')
}

const HEADING_RE = /^(#{1,6})\s+(.*)$/
const UNORDERED_RE = /^[-*]\s+(.*)$/
const ORDERED_RE = /^\d+\.\s+(.*)$/
/** Matches `&gt;`, not `>`, because block detection runs *after* escapeHtml()
 *  — see the security invariant up top. Blockquote is the only marker the
 *  escape pass rewrites; #, -, *, ` and digits all survive it unchanged. */
const QUOTE_RE = /^&gt;\s?(.*)$/
const RULE_RE = /^(?:-{3,}|\*{3,})$/
const FENCE_RE = /^```/

/**
 * Render markdown to an HTML string.
 *
 * Returns '' for empty/whitespace-only input so callers can treat "no body"
 * as falsy (CLAUDE.md §6, handle empty data gracefully).
 */
export function renderMarkdown(source: string | null | undefined): string {
  if (!source?.trim()) return ''

  // Escape once, up front — see the security invariant at the top of the file.
  const lines = escapeHtml(source).replace(/\r\n?/g, '\n').split('\n')
  const out: string[] = []

  let paragraph: string[] = []
  let listItems: string[] = []
  let listTag: 'ul' | 'ol' | null = null
  let quoteLines: string[] = []
  let codeLines: string[] | null = null

  function flushParagraph() {
    if (paragraph.length === 0) return
    out.push(`<p>${renderInline(paragraph.join(' '))}</p>`)
    paragraph = []
  }

  function flushList() {
    if (!listTag) return
    const items = listItems.map((item) => `<li>${renderInline(item)}</li>`).join('')
    out.push(`<${listTag}>${items}</${listTag}>`)
    listItems = []
    listTag = null
  }

  function flushQuote() {
    if (quoteLines.length === 0) return
    out.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`)
    quoteLines = []
  }

  /** Close every open block. Called before starting a block of another kind. */
  function flushAll() {
    flushParagraph()
    flushList()
    flushQuote()
  }

  for (const line of lines) {
    // Inside a fenced block everything is literal until the closing fence.
    if (codeLines) {
      if (FENCE_RE.test(line)) {
        out.push(`<pre><code>${codeLines.join('\n')}</code></pre>`)
        codeLines = null
      } else {
        codeLines.push(line)
      }
      continue
    }

    if (FENCE_RE.test(line)) {
      flushAll()
      codeLines = []
      continue
    }

    if (line.trim() === '') {
      flushAll()
      continue
    }

    if (RULE_RE.test(line.trim())) {
      flushAll()
      out.push('<hr />')
      continue
    }

    const heading = line.match(HEADING_RE)
    if (heading) {
      flushAll()
      const level = heading[1].length
      out.push(`<h${level}>${renderInline(heading[2].trim())}</h${level}>`)
      continue
    }

    const quote = line.match(QUOTE_RE)
    if (quote) {
      flushParagraph()
      flushList()
      quoteLines.push(quote[1])
      continue
    }

    const unordered = line.match(UNORDERED_RE)
    if (unordered) {
      flushParagraph()
      flushQuote()
      if (listTag !== 'ul') flushList()
      listTag = 'ul'
      listItems.push(unordered[1])
      continue
    }

    const ordered = line.match(ORDERED_RE)
    if (ordered) {
      flushParagraph()
      flushQuote()
      if (listTag !== 'ol') flushList()
      listTag = 'ol'
      listItems.push(ordered[1])
      continue
    }

    // Anything else is paragraph text; consecutive lines join with a space,
    // the same way markdown collapses a soft wrap.
    flushList()
    flushQuote()
    paragraph.push(line.trim())
  }

  // An unterminated fence still renders, rather than swallowing the body.
  if (codeLines) out.push(`<pre><code>${codeLines.join('\n')}</code></pre>`)
  flushAll()

  return out.join('')
}
