'use client'

/**
 * The blog body editor. TipTap, emitting the document tree that
 * src/lib/richtext.ts validates and RichText.tsx renders.
 *
 * The value handed up through onChange is JSON.stringify(editor.getJSON()) —
 * never HTML. See the note at the top of richtext.ts for why the storage
 * format is a tree.
 *
 * Legacy posts hold markdown in the same column. Those are converted on open
 * by feeding TipTap the HTML that renderMarkdown() produces (already escaped,
 * so nothing author-supplied is parsed as markup), which means a post upgrades
 * the first time it is opened and saved — and not before.
 */
import { useState } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import type { Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Highlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  Code,
  Heading2,
  Heading3,
  Heading4,
  Highlighter,
  Italic,
  Link2,
  Link2Off,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Squircle,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
  X,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import CtaButton from './ctaNode'
import { renderMarkdown } from '@/lib/markdown'
import { parseRichContent } from '@/lib/richtext'
import { PROSE_ADMIN_COLORS, PROSE_STRUCTURE } from '@/lib/prose'
import { cn } from '@/lib/utils'

/** Toolbar button. `active` is the pressed state, so a screen reader can tell
 *  whether the caret is already inside bold text. */
function ToolButton({
  onClick,
  active,
  disabled,
  label,
  children,
}: {
  onClick: () => void
  active?: boolean
  disabled?: boolean
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        'inline-flex size-8 items-center justify-center rounded transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-500',
        'disabled:cursor-not-allowed disabled:opacity-40',
        active ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      )}
    >
      {children}
    </button>
  )
}

function Divider() {
  return <span aria-hidden="true" className="mx-0.5 h-6 w-px self-center bg-slate-200" />
}

/** The initial TipTap content for a stored value: a document tree as-is, or a
 *  legacy markdown body converted to HTML for TipTap to parse. */
function initialContent(value: string): string | object {
  const parsed = parseRichContent(value)
  if (parsed.kind === 'rich') return parsed.doc
  if (parsed.kind === 'markdown') return renderMarkdown(parsed.source)
  return ''
}

export default function RichTextEditor({
  value,
  onChange,
  error,
}: {
  value: string
  onChange: (next: string) => void
  error?: string
}) {
  // Which inline prompt is open, if any. Both write through the editor, so
  // only one can be open at a time.
  const [prompt, setPrompt] = useState<'link' | 'cta' | null>(null)
  const [linkHref, setLinkHref] = useState('')
  const [ctaLabel, setCtaLabel] = useState('')
  const [ctaHref, setCtaHref] = useState('')

  // Only the first render's value seeds the editor. Re-seeding on every change
  // would fight the user's caret, since onChange feeds the same value back.
  // A useState initializer rather than a ref: a ref read during render is a
  // React Compiler violation, and this value is captured once either way.
  const [seed] = useState(value)

  const editor = useEditor({
    // Next renders this on the server first; without it TipTap warns about a
    // hydration mismatch (CLAUDE.md §7 — this project is Next 16/React 19).
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        // The post title is the page's <h1>; a second one in the body would
        // break the outline, so the body starts at h2 (see richtext.ts).
        heading: { levels: [2, 3, 4] },
        link: {
          openOnClick: false,
          autolink: true,
          // Matches isSafeHref() in markdown.ts — the validator rejects
          // anything else server-side, so allowing it here would only produce
          // a link that fails to save.
          protocols: ['http', 'https', 'mailto'],
        },
      }),
      Highlight,
      // 'cta' included so the align buttons work on a button too — without it
      // TextAlign never adds the attribute to that node, and alignmentClass()
      // on the public side has nothing to read.
      TextAlign.configure({ types: ['heading', 'paragraph', 'cta'] }),
      CtaButton,
    ],
    content: initialContent(seed),
    editorProps: {
      attributes: {
        class: cn(
          PROSE_STRUCTURE,
          PROSE_ADMIN_COLORS,
          'min-h-64 px-3 py-2 focus:outline-none',
          // The editor canvas has to show the same block spacing the public
          // page will, or "it looked right in the editor" stops being true.
          '[&_[data-type=cta]]:no-underline'
        ),
      },
    },
    onUpdate: ({ editor: instance }) => {
      onChange(JSON.stringify(instance.getJSON()))
    },
  })

  if (!editor) {
    return (
      <div className="min-h-64 rounded-md border border-slate-200 bg-slate-50" aria-busy="true" />
    )
  }

  function openLinkPrompt(instance: Editor) {
    setLinkHref(instance.getAttributes('link').href ?? '')
    setPrompt('link')
  }

  function applyLink(instance: Editor) {
    const href = linkHref.trim()
    if (href === '') {
      instance.chain().focus().extendMarkRange('link').unsetLink().run()
    } else {
      instance.chain().focus().extendMarkRange('link').setLink({ href }).run()
    }
    setPrompt(null)
  }

  function applyCta(instance: Editor) {
    const label = ctaLabel.trim()
    const href = ctaHref.trim()
    if (label === '' || href === '') return
    instance.chain().focus().insertContent({ type: 'cta', attrs: { label, href } }).run()
    setCtaLabel('')
    setCtaHref('')
    setPrompt(null)
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={cn(
          'overflow-hidden rounded-md border',
          error ? 'border-red-600' : 'border-slate-200'
        )}
      >
        <div
          role="toolbar"
          aria-label="Formatting"
          className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-slate-50 p-1.5"
        >
          <ToolButton
            label="Bold"
            active={editor.isActive('bold')}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <Bold className="size-4" />
          </ToolButton>
          <ToolButton
            label="Italic"
            active={editor.isActive('italic')}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <Italic className="size-4" />
          </ToolButton>
          <ToolButton
            label="Underline"
            active={editor.isActive('underline')}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <UnderlineIcon className="size-4" />
          </ToolButton>
          <ToolButton
            label="Strikethrough"
            active={editor.isActive('strike')}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <Strikethrough className="size-4" />
          </ToolButton>
          <ToolButton
            label="Highlight"
            active={editor.isActive('highlight')}
            onClick={() => editor.chain().focus().toggleHighlight().run()}
          >
            <Highlighter className="size-4" />
          </ToolButton>

          <Divider />

          <ToolButton
            label="Heading 1"
            active={editor.isActive('heading', { level: 2 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            <Heading2 className="size-4" />
          </ToolButton>
          <ToolButton
            label="Heading 2"
            active={editor.isActive('heading', { level: 3 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            <Heading3 className="size-4" />
          </ToolButton>
          <ToolButton
            label="Heading 3"
            active={editor.isActive('heading', { level: 4 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
          >
            <Heading4 className="size-4" />
          </ToolButton>

          <Divider />

          <ToolButton
            label="Bulleted list"
            active={editor.isActive('bulletList')}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            <List className="size-4" />
          </ToolButton>
          <ToolButton
            label="Numbered list"
            active={editor.isActive('orderedList')}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered className="size-4" />
          </ToolButton>
          <ToolButton
            label="Quote"
            active={editor.isActive('blockquote')}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            <Quote className="size-4" />
          </ToolButton>
          <ToolButton
            label="Code block"
            active={editor.isActive('codeBlock')}
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          >
            <Code className="size-4" />
          </ToolButton>
          <ToolButton
            label="Divider"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
          >
            <Minus className="size-4" />
          </ToolButton>

          <Divider />

          <ToolButton
            label="Align left"
            active={editor.isActive({ textAlign: 'left' })}
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
          >
            <AlignLeft className="size-4" />
          </ToolButton>
          <ToolButton
            label="Align centre"
            active={editor.isActive({ textAlign: 'center' })}
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
          >
            <AlignCenter className="size-4" />
          </ToolButton>
          <ToolButton
            label="Align right"
            active={editor.isActive({ textAlign: 'right' })}
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
          >
            <AlignRight className="size-4" />
          </ToolButton>

          <Divider />

          <ToolButton
            label="Add or edit link"
            active={editor.isActive('link')}
            onClick={() => openLinkPrompt(editor)}
          >
            <Link2 className="size-4" />
          </ToolButton>
          <ToolButton
            label="Remove link"
            disabled={!editor.isActive('link')}
            onClick={() => editor.chain().focus().extendMarkRange('link').unsetLink().run()}
          >
            <Link2Off className="size-4" />
          </ToolButton>
          <ToolButton label="Insert button" onClick={() => setPrompt('cta')}>
            <Squircle className="size-4" />
          </ToolButton>

          <Divider />

          <ToolButton
            label="Undo"
            disabled={!editor.can().undo()}
            onClick={() => editor.chain().focus().undo().run()}
          >
            <Undo2 className="size-4" />
          </ToolButton>
          <ToolButton
            label="Redo"
            disabled={!editor.can().redo()}
            onClick={() => editor.chain().focus().redo().run()}
          >
            <Redo2 className="size-4" />
          </ToolButton>
        </div>

        {/* Inline prompts rather than window.prompt: this is a client-facing
            dashboard, and a native prompt is unstyleable, unlabelled for
            screen readers, and blocked outright in some browsers. */}
        {prompt === 'link' ? (
          <div className="flex flex-wrap items-end gap-2 border-b border-slate-200 bg-white p-2">
            <Input
              // The prompt only mounts when opened, so autoFocus lands the
              // caret here exactly once, without needing a ref (ui/Input does
              // not forward one).
              autoFocus
              label="Link URL"
              wrapperClassName="min-w-56 flex-1"
              placeholder="https://example.com or /contact"
              value={linkHref}
              onChange={(e) => setLinkHref(e.target.value)}
              onKeyDown={(e) => {
                // Enter must not reach the surrounding <form>, which would
                // submit the whole post instead of applying the link.
                if (e.key === 'Enter') {
                  e.preventDefault()
                  applyLink(editor)
                }
                if (e.key === 'Escape') setPrompt(null)
              }}
            />
            <Button type="button" size="sm" onClick={() => applyLink(editor)}>
              <Check className="size-4" /> Apply
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={() => setPrompt(null)}>
              <X className="size-4" /> Cancel
            </Button>
          </div>
        ) : null}

        {prompt === 'cta' ? (
          <div className="flex flex-wrap items-end gap-2 border-b border-slate-200 bg-white p-2">
            <Input
              autoFocus
              label="Button text"
              wrapperClassName="min-w-40 flex-1"
              placeholder="Book a slot"
              value={ctaLabel}
              onChange={(e) => setCtaLabel(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') e.preventDefault()
                if (e.key === 'Escape') setPrompt(null)
              }}
            />
            <Input
              label="Button link"
              wrapperClassName="min-w-40 flex-1"
              placeholder="/booking"
              value={ctaHref}
              onChange={(e) => setCtaHref(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  applyCta(editor)
                }
                if (e.key === 'Escape') setPrompt(null)
              }}
            />
            <Button
              type="button"
              size="sm"
              disabled={ctaLabel.trim() === '' || ctaHref.trim() === ''}
              onClick={() => applyCta(editor)}
            >
              <Check className="size-4" /> Insert
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={() => setPrompt(null)}>
              <X className="size-4" /> Cancel
            </Button>
          </div>
        ) : null}

        <EditorContent editor={editor} />
      </div>

      {error ? (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  )
}
