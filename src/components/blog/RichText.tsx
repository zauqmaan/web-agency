// Renders a stored rich-text document (src/lib/richtext.ts) as React elements.
//
// Server Component, and deliberately not a string of HTML: every tag below is
// one this file wrote, so there is nothing to sanitise and no
// dangerouslySetInnerHTML in the rich-text path at all. An unknown node type
// renders nothing rather than throwing — a post body must never take the page
// down (CLAUDE.md §6).
import type { ReactNode } from 'react'
import Link from 'next/link'
import { alignmentClass, isSafeHref } from '@/lib/richtext'
import type { RichMark, RichNode } from '@/lib/richtext'
import { cn } from '@/lib/utils'

/** Wrap a text run in its marks, innermost first. Order within a run doesn't
 *  change the result — these all nest freely — so the array order is used
 *  as-is. */
function applyMarks(text: string, marks: RichMark[] | undefined, keyPrefix: string): ReactNode {
  if (!marks || marks.length === 0) return text

  let node: ReactNode = text

  marks.forEach((mark, i) => {
    const key = `${keyPrefix}-m${i}`
    switch (mark.type) {
      case 'bold':
        node = <strong key={key}>{node}</strong>
        break
      case 'italic':
        node = <em key={key}>{node}</em>
        break
      case 'underline':
        node = <u key={key}>{node}</u>
        break
      case 'strike':
        node = <s key={key}>{node}</s>
        break
      case 'code':
        node = <code key={key}>{node}</code>
        break
      case 'highlight':
        // Colour lives in PROSE_BRAND_COLORS, not here, so the editor canvas
        // and the public page show the author the same highlight.
        node = <mark key={key}>{node}</mark>
        break
      case 'link': {
        const href = mark.attrs?.href
        // Re-checked at render even though the validator already rejected
        // hostile hrefs on the way in: this is the last gate before it
        // reaches a browser, and a row could predate the validator.
        if (typeof href !== 'string' || href === '' || !isSafeHref(href)) break
        const external = /^https?:\/\//i.test(href)
        node = (
          <a
            key={key}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {node}
          </a>
        )
        break
      }
      default:
        // Unknown mark: keep the text, drop the formatting.
        break
    }
  })

  return node
}

/** The CTA block — the one node with no markdown equivalent, and the reason
 *  the document is stored as a tree rather than HTML: its styling comes from
 *  the deployment's brand tokens at render time, not from anything stored. */
function CtaBlock({ node, className }: { node: RichNode; className?: string }) {
  const href = typeof node.attrs?.href === 'string' ? node.attrs.href : ''
  const label = typeof node.attrs?.label === 'string' ? node.attrs.label : ''
  if (href === '' || label.trim() === '' || !isSafeHref(href)) return null

  const external = /^https?:\/\//i.test(href)
  // `cta-button` is a marker, not a utility: the prose link rules in
  // lib/prose.ts exclude it by name. Without it those rules win on
  // specificity (a descendant `a` selector beats a class on the anchor) and
  // repaint the label primary-on-primary, which reads as no text at all.
  //
  // bg-primary + text-white matches ui/Button's primary variant. Not
  // text-background: that token is the page background, which carries no
  // guarantee of contrast against the primary colour it sits on.
  const classes =
    'cta-button inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 font-medium text-white no-underline transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

  return (
    <div className={cn('my-6', className)}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {label}
        </a>
      ) : (
        <Link href={href} className={classes}>
          {label}
        </Link>
      )}
    </div>
  )
}

function renderChildren(node: RichNode, keyPrefix: string): ReactNode {
  if (!node.content || node.content.length === 0) return null
  return node.content.map((child, i) => (
    <RenderNode key={`${keyPrefix}-${i}`} node={child} keyPrefix={`${keyPrefix}-${i}`} />
  ))
}

function RenderNode({ node, keyPrefix }: { node: RichNode; keyPrefix: string }) {
  const align = alignmentClass(node.attrs)

  switch (node.type) {
    case 'text':
      return <>{applyMarks(node.text ?? '', node.marks, keyPrefix)}</>

    case 'paragraph': {
      // TipTap emits an empty paragraph for a blank line. Rendering it as <p>
      // with nothing inside collapses to zero height, so it becomes a spacer
      // the author can actually see the effect of.
      const children = renderChildren(node, keyPrefix)
      if (!children) return <p className={cn(align)}>&nbsp;</p>
      return <p className={cn(align)}>{children}</p>
    }

    case 'heading': {
      const raw = node.attrs?.level
      const level = typeof raw === 'number' && raw >= 2 && raw <= 4 ? raw : 2
      // Levels are clamped to h2–h4: the post title is the page's h1, so a
      // second h1 inside the body would break the document outline.
      const Tag = (level === 2 ? 'h2' : level === 3 ? 'h3' : 'h4') as 'h2' | 'h3' | 'h4'
      return <Tag className={cn(align)}>{renderChildren(node, keyPrefix)}</Tag>
    }

    case 'bulletList':
      return <ul>{renderChildren(node, keyPrefix)}</ul>

    case 'orderedList':
      return <ol>{renderChildren(node, keyPrefix)}</ol>

    case 'listItem':
      return <li>{renderChildren(node, keyPrefix)}</li>

    case 'blockquote':
      return <blockquote>{renderChildren(node, keyPrefix)}</blockquote>

    case 'codeBlock':
      return (
        <pre>
          <code>{renderChildren(node, keyPrefix)}</code>
        </pre>
      )

    case 'horizontalRule':
      return <hr />

    case 'hardBreak':
      return <br />

    case 'cta':
      return <CtaBlock node={node} className={align} />

    default:
      // Unknown node: render nothing rather than crash. The validator should
      // have rejected it on write, so this only fires for a row that predates
      // the current allowlist.
      return null
  }
}

export default function RichText({ doc }: { doc: { content?: RichNode[] } }) {
  if (!doc.content || doc.content.length === 0) return null

  return (
    <>
      {doc.content.map((node, i) => (
        <RenderNode key={`n${i}`} node={node} keyPrefix={`n${i}`} />
      ))}
    </>
  )
}
