import type { Business } from '@/types/database'
import type { BrandColors, TemplateConfig } from '@/types/template'

/**
 * The brand colour system (ROADMAP §4).
 *
 * Resolution order: database value → template default → the neutral palette
 * below. The result is injected as --brand-* custom properties on <body> in
 * src/app/layout.tsx, where Tailwind's @theme inline mapping in globals.css
 * turns them into bg-primary, text-text, border-accent and so on.
 */

/** Only the columns the colour system reads. Narrowed so the layout's query
 *  can stay a five-column select rather than a whole-row fetch. */
export type BusinessBranding = Pick<
  Business,
  'primary_color' | 'secondary_color' | 'accent_color' | 'background_color' | 'text_color'
>

/**
 * Last-resort palette, used when there is neither a database value nor a
 * template. MUST stay in sync with the :root block in src/app/globals.css —
 * these are the same five colours, duplicated because CSS cannot be imported
 * into TypeScript. Chosen to pass WCAG AA against each other.
 */
export const DEFAULT_BRAND_COLORS: BrandColors = {
  primary: '#1d4ed8',
  secondary: '#0f172a',
  accent: '#b45309',
  background: '#ffffff',
  text: '#171717',
}

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i

/** #RGB or #RRGGBB. Deliberately strict: the swatch half of ColorPicker only
 *  ever emits hex, but the paired text input is free-form — a person can type
 *  anything into it, which is exactly why normalizeHexColorInput() below
 *  exists to clean up the common miss (no leading '#') before this runs. */
export function isValidHexColor(value: string): boolean {
  return HEX_COLOR.test(value.trim())
}

/** Best-effort clean-up for what a person actually types: trims whitespace
 *  and adds a missing leading '#' when the rest already looks like hex digits
 *  (3 or 6 of them) — "1d4ed8" becomes "#1d4ed8" without the user needing to
 *  remember the punctuation. Never invents a colour: anything that isn't
 *  recognizably hex-shaped passes through unchanged for isValidHexColor() to
 *  reject and show as an error. */
export function normalizeHexColorInput(value: string): string {
  const trimmed = value.trim()
  if (trimmed === '' || trimmed.startsWith('#')) return trimmed
  if (/^[0-9a-f]{3}$/i.test(trimmed) || /^[0-9a-f]{6}$/i.test(trimmed)) {
    return `#${trimmed}`
  }
  return trimmed
}

/**
 * Picks the first usable colour, treating empty strings and invalid hex as
 * absent.
 *
 * Rejecting invalid hex matters more than it looks: an unparseable value is
 * still a legal CSS custom property, so `--brand-primary: not-a-colour` makes
 * every `bg-primary` invalid at computed-value time and silently renders
 * transparent. Falling back is the only way that failure stays visible-as-normal
 * rather than shipping an invisible site.
 */
function pickColor(dbValue: string | null, templateValue: string | undefined, field: string): string {
  const candidates: [string | null | undefined, string][] = [
    [dbValue, 'database'],
    [templateValue, 'template'],
  ]

  for (const [value, source] of candidates) {
    if (value === null || value === undefined) continue
    const trimmed = value.trim()
    if (trimmed === '') continue

    if (!isValidHexColor(trimmed)) {
      console.warn(
        `[resolveColors] Ignoring invalid ${source} colour for "${field}": ${JSON.stringify(value)}. ` +
          'Expected #RGB or #RRGGBB.'
      )
      continue
    }

    return trimmed
  }

  return DEFAULT_BRAND_COLORS[field as keyof BrandColors]
}

/**
 * Database-first, template-fallback colour resolution.
 *
 * Both arguments are nullable on purpose: the root layout must render even when
 * NEXT_PUBLIC_TEMPLATE_ID is unset or Supabase is unreachable, so a misconfigured
 * deployment degrades to a plain, readable site instead of a 500.
 */
export function resolveColors(
  template: TemplateConfig | null,
  business: BusinessBranding | null
): BrandColors {
  return {
    primary: pickColor(business?.primary_color ?? null, template?.colors.primary, 'primary'),
    secondary: pickColor(business?.secondary_color ?? null, template?.colors.secondary, 'secondary'),
    accent: pickColor(business?.accent_color ?? null, template?.colors.accent, 'accent'),
    background: pickColor(
      business?.background_color ?? null,
      template?.colors.background,
      'background'
    ),
    text: pickColor(business?.text_color ?? null, template?.colors.text, 'text'),
  }
}

/* ── WCAG contrast ─────────────────────────────────────────────────────────
 * Used by the dashboard colour picker to warn before a client saves a palette
 * that makes their own site unreadable (CLAUDE.md §5, §8). */

/** Hex → 0-255 channels, expanding the #RGB shorthand. Null if unparseable. */
function parseHex(value: string): { r: number; g: number; b: number } | null {
  const trimmed = value.trim()
  if (!isValidHexColor(trimmed)) return null

  let hex = trimmed.slice(1)
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]
  }

  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  }
}

/** WCAG 2.1 relative luminance. Channels are linearised out of sRGB first. */
function relativeLuminance({ r, g, b }: { r: number; g: number; b: number }): number {
  const linearise = (channel: number) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  }

  return 0.2126 * linearise(r) + 0.7152 * linearise(g) + 0.0722 * linearise(b)
}

/**
 * WCAG 2.1 contrast ratio, 1 (identical) to 21 (black on white).
 *
 * Returns null rather than a number when either colour cannot be parsed — a
 * caller that renders "3.2:1" for a colour it failed to read is worse than one
 * that says it does not know.
 */
export function getContrastRatio(foreground: string, background: string): number | null {
  const fg = parseHex(foreground)
  const bg = parseHex(background)
  if (!fg || !bg) return null

  const l1 = relativeLuminance(fg)
  const l2 = relativeLuminance(bg)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)

  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * WCAG AA: 4.5:1 for body text, 3:1 for large text (18pt / 14pt bold).
 * An unparseable colour returns false — refuse to certify what we cannot measure.
 */
export function meetsContrastAA(
  foreground: string,
  background: string,
  largeText = false
): boolean {
  const ratio = getContrastRatio(foreground, background)
  if (ratio === null) return false
  return ratio >= (largeText ? 3 : 4.5)
}

export interface ContrastPairing {
  /** What in the UI this pairing governs. */
  label: string
  foreground: string
  background: string
  ratio: number | null
  passes: boolean
}

/**
 * Every colour pairing the component set actually puts on screen, checked
 * against WCAG AA.
 *
 * Defined once here rather than in each consumer so the dashboard colour picker
 * and the component gallery cannot drift apart on what "readable" means. If a
 * component starts combining two brand colours in a new way, the pairing belongs
 * in this list.
 *
 * Note the '#ffffff' entries are coupled to Button's filled variants, which
 * hardcode `text-white`. Change one and this list must follow.
 */
export function auditPalette(colors: BrandColors): ContrastPairing[] {
  const pairings: [string, string, string][] = [
    ['Body text on background', colors.text, colors.background],
    ['White on primary — filled button', '#ffffff', colors.primary],
    ['White on secondary — filled button', '#ffffff', colors.secondary],
    ['Primary on background — link, outline, ghost', colors.primary, colors.background],
    ['Accent on background — badge, highlight', colors.accent, colors.background],
  ]

  return pairings.map(([label, foreground, background]) => ({
    label,
    foreground,
    background,
    ratio: getContrastRatio(foreground, background),
    passes: meetsContrastAA(foreground, background),
  }))
}
