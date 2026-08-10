/**
 * Styling for the HTML that renderMarkdown() emits (src/lib/markdown.ts).
 *
 * Split into structure and colour because the two consumers legitimately
 * differ on colour but not on layout:
 *   - the public post body uses brand tokens (text-text, text-primary), which
 *     re-theme per deployment (CLAUDE.md §5);
 *   - the dashboard's write/preview toggle uses the neutral slate admin
 *     palette, which must look identical across every deployment (see the note
 *     at the top of DashboardSidebar.tsx).
 *
 * Keeping the structural half in one constant means a spacing or list-style
 * fix lands in both places at once, while neither has to inherit the other's
 * palette. There is no @tailwindcss/typography in this project, hence the
 * explicit descendant selectors.
 *
 * The tag set is fixed and small — it is exactly what renderMarkdown() can
 * produce. If you teach the renderer a new tag, style it here.
 */
export const PROSE_STRUCTURE = [
  'break-words',
  '[&_h1]:mt-6 [&_h1]:mb-3 [&_h1]:text-3xl [&_h1]:font-semibold',
  '[&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold',
  '[&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold',
  '[&_h4]:mt-4 [&_h4]:mb-2 [&_h4]:text-lg [&_h4]:font-semibold',
  '[&_h5]:mt-4 [&_h5]:mb-2 [&_h5]:font-semibold',
  '[&_h6]:mt-4 [&_h6]:mb-2 [&_h6]:font-semibold',
  '[&_p]:my-4 [&_p]:leading-relaxed',
  '[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6',
  '[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6',
  '[&_li]:my-1',
  '[&_a]:underline [&_a]:underline-offset-2',
  '[&_strong]:font-semibold',
  '[&_em]:italic',
  '[&_code]:rounded [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em]',
  '[&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:p-4',
  '[&_pre_code]:bg-transparent [&_pre_code]:p-0',
  '[&_blockquote]:my-5 [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic',
  '[&_hr]:my-8',
  // Never let the first/last child push the container open — the surrounding
  // layout owns the outer spacing.
  '[&>*:first-child]:mt-0 [&>*:last-child]:mb-0',
].join(' ')

/** Brand-token colours for the public site. Pairs with PROSE_STRUCTURE. */
export const PROSE_BRAND_COLORS = [
  'text-text/85',
  '[&_h1]:text-text [&_h2]:text-text [&_h3]:text-text',
  '[&_h4]:text-text [&_h5]:text-text [&_h6]:text-text',
  '[&_a]:text-primary hover:[&_a]:text-accent',
  '[&_strong]:text-text',
  '[&_code]:bg-text/10 [&_code]:text-text',
  '[&_pre]:bg-text [&_pre]:text-background',
  '[&_pre_code]:text-background',
  '[&_blockquote]:border-primary/40 [&_blockquote]:text-text/70',
  '[&_hr]:border-text/15',
].join(' ')

/** Neutral slate colours for the dashboard preview. Pairs with
 *  PROSE_STRUCTURE. Deliberately not brand tokens — see the note above. */
export const PROSE_ADMIN_COLORS = [
  'text-slate-700',
  '[&_h1]:text-slate-900 [&_h2]:text-slate-900 [&_h3]:text-slate-900',
  '[&_h4]:text-slate-900 [&_h5]:text-slate-900 [&_h6]:text-slate-900',
  '[&_a]:text-blue-600',
  '[&_strong]:text-slate-900',
  '[&_code]:bg-slate-100 [&_code]:text-slate-800',
  '[&_pre]:bg-slate-900',
  '[&_pre_code]:text-slate-100',
  '[&_blockquote]:border-slate-300 [&_blockquote]:text-slate-600',
  '[&_hr]:border-slate-200',
].join(' ')
