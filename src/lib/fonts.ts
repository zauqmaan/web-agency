import { Archivo, Inter, Playfair_Display } from 'next/font/google'
import type { TemplateConfig } from '@/types/template'

/**
 * Build-time font registry.
 *
 * next/font/google only works with static, top-level loader calls — the font
 * family has to be a literal at build time, so a template cannot pick a Google
 * font by an arbitrary runtime string. Every font any template asks for is
 * therefore declared once here, each with its own --font-* CSS variable, and
 * getTemplateFonts() selects the active template's pair by name.
 *
 * Adding a template with a new font means adding one loader const and one
 * registry entry — nothing else.
 */

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

// Variable weight (400–900) geometric grotesque — heavy enough at 700/800 for
// a bold, industrial heading without needing a separate Black-only family.
const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  display: 'swap',
})

interface RegisteredFont {
  /** The className next/font generates; sets its CSS variable on the element. */
  className: string
  /** The CSS variable that className defines, e.g. 'var(--font-inter)'. */
  cssVar: string
}

/** Keyed by the family name templates use in `fonts.heading` / `fonts.body`. */
const fontRegistry: Record<string, RegisteredFont> = {
  Inter: { className: inter.variable, cssVar: 'var(--font-inter)' },
  'Playfair Display': { className: playfair.variable, cssVar: 'var(--font-playfair)' },
  Archivo: { className: archivo.variable, cssVar: 'var(--font-archivo)' },
}

/** Body fallback when a template names an unmapped font — Inter is the neutral
 *  default the base palette assumes. */
const DEFAULT_FONT = 'Inter'

export interface TemplateFonts {
  /** Space-joined next/font classNames to apply to <html>. */
  className: string
  /** Value for --font-heading. */
  headingVar: string
  /** Value for --font-body. */
  bodyVar: string
}

/**
 * Resolve the active template's heading/body fonts to the classes and CSS
 * variable values the root layout needs. A template with no `fonts` block, or
 * one naming a font not in the registry, falls back to the default rather than
 * shipping an unstyled page.
 */
export function getTemplateFonts(template: TemplateConfig): TemplateFonts {
  const heading = fontRegistry[template.fonts?.heading ?? ''] ?? fontRegistry[DEFAULT_FONT]
  const body = fontRegistry[template.fonts?.body ?? ''] ?? fontRegistry[DEFAULT_FONT]

  // Dedupe so a template using one family for both does not emit it twice.
  const classNames = Array.from(new Set([heading.className, body.className]))

  return {
    className: classNames.join(' '),
    headingVar: heading.cssVar,
    bodyVar: body.cssVar,
  }
}
