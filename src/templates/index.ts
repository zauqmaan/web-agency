import type { SectionType, TemplateConfig } from '@/types/template'
import { restaurantTemplate } from './restaurant'
import { salonTemplate } from './salon'
import { clinicTemplate } from './clinic'
import { lawFirmTemplate } from './law-firm'
import { constructionTemplate } from './construction'

// Register each template here as it is built out.
export const templates: Record<string, TemplateConfig> = {
  restaurant: restaurantTemplate,
  salon: salonTemplate,
  clinic: clinicTemplate,
  'law-firm': lawFirmTemplate,
  construction: constructionTemplate,
}

/** Every template id this build knows how to render. */
export const KNOWN_TEMPLATE_IDS = Object.keys(templates)

/**
 * Look up a template by id without the deploy-time semantics of
 * getActiveTemplate(). Returns undefined for an unknown id rather than throwing —
 * for callers that have an id in hand (e.g. the /preview/[template] demos or the
 * dashboard) and want to branch on "not found" themselves. Public rendering must
 * use getActiveTemplate(); see CLAUDE.md §1.
 */
export function getTemplate(id: string): TemplateConfig | undefined {
  return templates[id]
}

/**
 * Resolve the template this deployment renders, from NEXT_PUBLIC_TEMPLATE_ID.
 * One deployment serves exactly one business — see CLAUDE.md §1.
 *
 * Throws on an unset or unknown id, and there is deliberately no non-throwing
 * variant. NEXT_PUBLIC_TEMPLATE_ID is a deploy-time environment variable, not a
 * value the dashboard can fix at runtime, so a wrong id has no graceful
 * degradation to offer — silently falling back would render a working-looking
 * site with quietly broken forms. assertValidTemplateId() turns this into a
 * build-time failure (see next.config.ts), so by the time any runtime code
 * calls this, the id is already known good and the throw is only a backstop.
 */
export function getActiveTemplate(): TemplateConfig {
  const id = process.env.NEXT_PUBLIC_TEMPLATE_ID
  const template = id ? templates[id] : undefined
  if (!template) {
    throw new Error(
      `Invalid NEXT_PUBLIC_TEMPLATE_ID "${id ?? '(unset)'}". ` +
        `Set it to one of: ${KNOWN_TEMPLATE_IDS.join(', ')}. ` +
        `It is a deploy-time environment variable — fix it in your environment and redeploy.`
    )
  }
  return template
}

/**
 * Whether a public route is enabled for the active template. The content pages
 * (about, services, gallery, contact, booking, blog) gate on this and call notFound()
 * when their key is absent, so a template that omits a page 404s it rather than
 * shipping a half-built route (CLAUDE.md §4). Keys are the canonical route
 * segments — the same word the folder under src/app/(site)/ uses — and any
 * display renaming (e.g. "Menu" for a restaurant) is handled separately by
 * `labels`, never here. Privacy and terms are universal legal pages and are
 * deliberately not gated on this.
 */
export function isPageEnabled(template: TemplateConfig, page: string): boolean {
  return template.pages.includes(page)
}

/**
 * The variant the template picked for `type` on its home page, so a standalone
 * page rendering the same section matches the home look (a restaurant's
 * /services stays the `menu-grid` its homepage uses). Falls back when the
 * template has no home section of that type.
 */
export function sectionVariant(
  template: TemplateConfig,
  type: SectionType,
  fallback: string
): string {
  return template.homeSections.find((section) => section.type === type)?.variant ?? fallback
}

/**
 * Fail the build — and `next dev` / `next start` — when NEXT_PUBLIC_TEMPLATE_ID
 * is unset or unknown. Called from next.config.ts, which Next evaluates before
 * it builds or serves, so a misconfigured deployment stops at the build step and
 * the last good deployment keeps serving, rather than shipping a broken site.
 */
export function assertValidTemplateId(): void {
  getActiveTemplate()
}
