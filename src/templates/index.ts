import type { TemplateConfig } from '@/types/template'
import { restaurantTemplate } from './restaurant'

// Register each template here as it is built out.
export const templates: Record<string, TemplateConfig> = {
  restaurant: restaurantTemplate,
}

/** Every template id this build knows how to render. */
export const KNOWN_TEMPLATE_IDS = Object.keys(templates)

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
 * Fail the build — and `next dev` / `next start` — when NEXT_PUBLIC_TEMPLATE_ID
 * is unset or unknown. Called from next.config.ts, which Next evaluates before
 * it builds or serves, so a misconfigured deployment stops at the build step and
 * the last good deployment keeps serving, rather than shipping a broken site.
 */
export function assertValidTemplateId(): void {
  getActiveTemplate()
}
