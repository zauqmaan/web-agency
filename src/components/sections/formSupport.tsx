'use client'

// Shared building blocks for ContactForm and BookingForm. Not a section itself —
// the two form sections compose these so the field rendering, honeypot and
// success/timestamp plumbing live in exactly one place (cf. ui/Field.tsx, which
// plays the same role for the input primitives).
import { useEffect, useRef } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { CheckCircle2 } from 'lucide-react'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select, { type SelectOption } from '@/components/ui/Select'
import { HONEYPOT_FIELD } from '@/lib/validation'
import type { SiteData } from '@/types/template'

/* ── Field metadata ────────────────────────────────────────────────────────
 * Kept aligned with the Zod registry in src/lib/validation.ts: a field required
 * there is required here, so the asterisk the user sees matches what the server
 * enforces. */
const FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  message: 'Message',
  notes: 'Additional notes',
  date: 'Date',
  time: 'Time',
  guests: 'Number of guests',
  service: 'Service',
  stylist: 'Team member',
  case_type: 'Case Type',
  project_type: 'Project Type',
  budget_range: 'Budget Range',
}

/** Fields whose select options come from the business's own services —
 *  the right source whenever a template's "services" are really something
 *  else by another name (a law firm's practice areas, a contractor's
 *  project types). Kept distinct from `stylist`, which sources from `team`. */
const SERVICE_BACKED_FIELDS = new Set(['service', 'case_type', 'project_type'])

/** Fixed, business-independent — no table backs a budget range. */
const BUDGET_RANGES: SelectOption[] = [
  { value: 'under-15k', label: 'Under $15,000' },
  { value: '15k-50k', label: '$15,000 – $50,000' },
  { value: '50k-150k', label: '$50,000 – $150,000' },
  { value: '150k-plus', label: '$150,000+' },
]
const INPUT_TYPES: Record<string, string> = { email: 'email', phone: 'tel' }
const AUTOCOMPLETE: Record<string, string> = { name: 'name', email: 'email', phone: 'tel' }
const REQUIRED_FIELDS = new Set(['name', 'email', 'message', 'date', 'time', 'guests'])
const WIDE_FIELDS = new Set(['message', 'notes'])

/** Whether a field should span both columns of the two-column form grid. */
export function isWideField(field: string): boolean {
  return WIDE_FIELDS.has(field)
}

/** `phone_number` → `Phone number`, for a field name with no explicit label. */
function humanize(field: string): string {
  const spaced = field.replace(/[_-]+/g, ' ').trim()
  return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}

/** Local (not UTC) yyyy-mm-dd, so "today" matches the visitor's calendar and the
 *  date picker's `min` blocks past dates without an off-by-one near midnight. */
export function todayLocalISO(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** 30-minute reservation slots, 09:00–21:30. Value is `HH:MM` (what the Zod
 *  TIME regex accepts); the label is a friendly 12-hour form. */
export const TIME_SLOTS: SelectOption[] = (() => {
  const slots: SelectOption[] = []
  for (let mins = 9 * 60; mins <= 21 * 60 + 30; mins += 30) {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    const value = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
    const period = h < 12 ? 'AM' : 'PM'
    const h12 = h % 12 === 0 ? 12 : h % 12
    const label = `${h12}:${String(m).padStart(2, '0')} ${period}`
    slots.push({ value, label })
  }
  return slots
})()

/**
 * A ref holding the moment the form became interactive on the client, for the
 * server-side time trap. Seeded at 0 and set to the real mount time in an effect
 * — reading a clock during render is impure (it also would have captured the
 * server's clock under SSR). The effect runs long before any human can submit,
 * so the ref always holds a real timestamp by the time a submission fires.
 */
export function useRenderTimestamp() {
  const ref = useRef<number>(0)
  useEffect(() => {
    ref.current = Date.now()
  }, [])
  return ref
}

interface FieldControlProps {
  field: string
  registration: UseFormRegisterReturn
  error?: string
  disabled?: boolean
  /** Only read for the service-backed selects (`service`, `case_type`,
   *  `project_type`) and `stylist`, which offer the business's own services
   *  / team as options. `budget_range`'s options are fixed and ignore this. */
  data: SiteData
}

/**
 * Renders the right control for a field name. New field names degrade to a text
 * input rather than throwing, mirroring the Zod fallback — a template can add a
 * field without either layer needing to know about it.
 */
export function FieldControl({ field, registration, error, disabled, data }: FieldControlProps) {
  const label = FIELD_LABELS[field] ?? humanize(field)
  const required = REQUIRED_FIELDS.has(field)

  if (field === 'message' || field === 'notes') {
    return (
      <Textarea
        label={label}
        required={required}
        error={error}
        disabled={disabled}
        rows={field === 'message' ? 5 : 3}
        {...registration}
      />
    )
  }

  if (field === 'date') {
    return (
      <Input
        type="date"
        min={todayLocalISO()}
        label={label}
        required={required}
        error={error}
        disabled={disabled}
        {...registration}
      />
    )
  }

  if (field === 'time') {
    return (
      <Select
        options={TIME_SLOTS}
        placeholder="Select a time"
        label={label}
        required={required}
        error={error}
        disabled={disabled}
        {...registration}
      />
    )
  }

  if (field === 'guests') {
    return (
      <Input
        type="number"
        min={1}
        max={50}
        inputMode="numeric"
        label={label}
        required={required}
        error={error}
        disabled={disabled}
        {...registration}
      />
    )
  }

  if (field === 'budget_range') {
    return (
      <Select
        options={BUDGET_RANGES}
        placeholder="Choose a budget range"
        label={label}
        required={required}
        error={error}
        disabled={disabled}
        {...registration}
      />
    )
  }

  if (field === 'stylist' || SERVICE_BACKED_FIELDS.has(field)) {
    // SERVICE_BACKED_FIELDS all reuse the services table — for a template
    // whose "services" are really something else by another name (a law
    // firm's practice areas, a contractor's project types), the same
    // options list is the right one to offer. stylist is the one exception,
    // sourced from team instead.
    const options: SelectOption[] =
      field === 'stylist'
        ? data.team.filter((t) => t.name).map((t) => ({ value: t.name, label: t.name }))
        : data.services.filter((s) => s.title).map((s) => ({ value: s.title, label: s.title }))

    // No rows yet in the database — fall back to a free-text input rather than
    // an empty, unusable select.
    if (options.length === 0) {
      return (
        <Input
          type="text"
          label={label}
          required={required}
          error={error}
          disabled={disabled}
          {...registration}
        />
      )
    }

    const placeholder =
      field === 'service'
        ? 'Choose a service'
        : field === 'case_type'
          ? 'Choose a case type'
          : field === 'project_type'
            ? 'Choose a project type'
            : 'No preference'

    return (
      <Select
        options={options}
        placeholder={placeholder}
        label={label}
        required={required}
        error={error}
        disabled={disabled}
        {...registration}
      />
    )
  }

  // name, email, phone, and any unknown field.
  return (
    <Input
      type={INPUT_TYPES[field] ?? 'text'}
      autoComplete={AUTOCOMPLETE[field]}
      label={label}
      required={required}
      error={error}
      disabled={disabled}
      {...registration}
    />
  )
}

/**
 * Hidden honeypot input. A real user never sees or fills it; a bot that fills
 * every field trips it. Positioned off-screen (not `display:none`) and marked
 * aria-hidden + tabIndex -1 so assistive tech and keyboard users skip it too.
 */
export function HoneypotField({ registration }: { registration: UseFormRegisterReturn }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
    >
      <label htmlFor={HONEYPOT_FIELD}>Company website</label>
      <input
        id={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        {...registration}
      />
    </div>
  )
}

/** Replaces the form once a submission succeeds. */
export function FormSuccess({ title, message }: { title: string; message: string }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 rounded-lg border border-text/10 bg-background px-6 py-12 text-center"
    >
      <CheckCircle2 className="size-12 text-primary" aria-hidden="true" />
      <h3 className="text-xl font-semibold text-text">{title}</h3>
      <p className="max-w-md text-text/70">{message}</p>
    </div>
  )
}
