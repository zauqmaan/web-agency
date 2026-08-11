// The CTA button node — the one block with no markdown equivalent, and the
// reason blog bodies are stored as a document tree rather than HTML.
//
// It stores only { label, href }. All styling is applied at render time by
// RichText.tsx from the deployment's brand tokens, so the same post renders in
// each client's own colours (CLAUDE.md §5). Nothing visual is persisted.
//
// The editor's rendering below is a plain styled <a> shell for the dashboard's
// canvas only; it is never what visitors see.
import { Node, mergeAttributes } from '@tiptap/core'

export interface CtaAttributes {
  label: string
  href: string
}

/**
 * An atom: the button is a single indivisible block with no editable children,
 * so the cursor steps over it rather than into it, and its label is changed
 * through the toolbar rather than by typing inside the button.
 */
const CtaButton = Node.create({
  name: 'cta',
  group: 'block',
  atom: true,
  draggable: true,
  selectable: true,

  addAttributes() {
    return {
      label: {
        default: '',
        parseHTML: (element) => element.getAttribute('data-label') ?? '',
        renderHTML: (attributes) => ({ 'data-label': attributes.label }),
      },
      href: {
        default: '',
        parseHTML: (element) => element.getAttribute('data-href') ?? '',
        renderHTML: (attributes) => ({ 'data-href': attributes.href }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="cta"]' }]
  },

  renderHTML({ HTMLAttributes, node }) {
    // Two elements, not one: the outer div is a block so the TextAlign
    // extension's `text-align` style has something to act on, and the inner
    // span is the inline-flex pill that gets pushed around by it. A single
    // inline-flex element would ignore its own text-align entirely, which is
    // why the align buttons appeared to do nothing to a button.
    return [
      'div',
      mergeAttributes(HTMLAttributes, { 'data-type': 'cta', class: 'my-4' }),
      [
        'span',
        {
          class:
            'inline-flex items-center justify-center rounded-md bg-slate-800 px-5 py-2.5 text-sm font-medium text-white',
        },
        String(node.attrs.label || 'Button'),
      ],
    ]
  },
})

export default CtaButton
