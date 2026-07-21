import type { TemplateConfig } from '@/types/template'
import { restaurantTemplate } from './restaurant'

// Register each template here as it is built out.
export const templates: Record<string, TemplateConfig> = {
  restaurant: restaurantTemplate,
}

/**
 * Resolve the template this deployment renders, from NEXT_PUBLIC_TEMPLATE_ID.
 * One deployment serves exactly one business — see CLAUDE.md §1.
 */
export function getActiveTemplate(): TemplateConfig {
  const id = process.env.NEXT_PUBLIC_TEMPLATE_ID
  const template = id ? templates[id] : undefined
  if (!template) {
    throw new Error(
      `Unknown NEXT_PUBLIC_TEMPLATE_ID "${id ?? '(unset)'}". ` +
        `Available: ${Object.keys(templates).join(', ')}`
    )
  }
  return template
}
