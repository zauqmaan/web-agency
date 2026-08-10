'use client'

// Client Component for useId/useState/useRef — see the note in Input.tsx.
import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import FieldShell, { fieldControlClasses } from './Field'

/**
 * A free-text field whose previously-used values are offered as a real
 * dropdown: pick an existing one, or choose "Add new…" and type your own.
 *
 * Replaces `<Input list="…">` + `<datalist>`, which was the wrong primitive for
 * this job. A datalist renders as a plain text box with no dropdown arrow and
 * no click-to-open affordance in Chrome or Edge — the suggestions only appear
 * once you have typed a matching prefix, so a user who doesn't already know a
 * category's exact spelling can't discover that the list exists at all. The
 * value is still free text (that's the point — these columns are plain TEXT,
 * not a foreign key to a taxonomy table), but the existing values are now
 * visible and one click away, which is what stops a client from writing
 * "Haircuts", "haircuts" and "Hair Cuts" into the same column.
 *
 * Native <select>, same reasoning as Select.tsx: mobile wheel pickers,
 * typeahead and screen-reader support come free, and a hand-rolled listbox
 * gets them wrong more often than not.
 */

/**
 * Sentinel for the "Add new…" entry. A <select> can only carry strings, so the
 * escape hatch needs a value no real entry can collide with. The leading space
 * is what guarantees that: every column feeding this control is written through
 * optionalText() in lib/validation.ts, which trims, so no stored value can
 * begin with whitespace.
 */
const ADD_NEW = ' add-new'

export interface SuggestFieldProps {
  label?: string
  /** Current value. '' means "not set". */
  value: string
  onChange: (next: string) => void
  /** Values already used elsewhere, shown as dropdown entries. */
  options: string[]
  error?: string
  helpText?: string
  required?: boolean
  /** Placeholder for the free-text input. */
  placeholder?: string
  /** Label for the empty option — e.g. "No category". */
  noneLabel?: string
  /** Label for the escape-hatch option — e.g. "Add new category…". */
  addLabel?: string
  /** Label for the button that returns to the dropdown. */
  backLabel?: string
  className?: string
}

export default function SuggestField({
  label,
  value,
  onChange,
  options,
  error,
  helpText,
  required,
  placeholder,
  noneLabel = 'None',
  addLabel = 'Add new…',
  backLabel = 'Choose from list',
  className,
}: SuggestFieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const helpId = `${id}-help`

  // Typing mode when there is nothing to pick from, or when the current value
  // predates the list it's being matched against (a row edited after its
  // category was renamed elsewhere) — otherwise the select would silently fail
  // to represent the value it was handed.
  const [typing, setTyping] = useState(
    () => options.length === 0 || (value !== '' && !options.includes(value))
  )

  const inputRef = useRef<HTMLInputElement>(null)
  // Focus the input only when the user asked for it, never on first mount —
  // otherwise opening the modal would steal focus into the middle of the form.
  const focusOnShow = useRef(false)

  useEffect(() => {
    if (typing && focusOnShow.current) {
      focusOnShow.current = false
      inputRef.current?.focus()
    }
  }, [typing])

  const describedBy = error ? errorId : helpText ? helpId : undefined

  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      helpText={helpText}
      required={required}
      errorId={errorId}
      helpId={helpId}
      className={className}
    >
      {typing ? (
        <div className="flex flex-col gap-1.5">
          <input
            id={id}
            ref={inputRef}
            type="text"
            value={value}
            placeholder={placeholder}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            onChange={(e) => onChange(e.target.value)}
            className={fieldControlClasses(Boolean(error))}
          />

          {/* Only offered when there is in fact a list to go back to. */}
          {options.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                setTyping(false)
                // The dropdown can only represent '' or a known option, so a
                // half-typed new value is dropped rather than silently kept as
                // an invisible selection.
                if (!options.includes(value)) onChange('')
              }}
              className="self-start rounded text-sm text-primary underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {backLabel}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="relative">
          <select
            id={id}
            value={value}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            onChange={(e) => {
              if (e.target.value === ADD_NEW) {
                focusOnShow.current = true
                setTyping(true)
                onChange('')
                return
              }
              onChange(e.target.value)
            }}
            // Room for the chevron, and the native arrow removed so there is
            // never a doubled-up arrow on Windows/Chrome.
            className={cn(fieldControlClasses(Boolean(error)), 'appearance-none pr-10')}
          >
            <option value="">{noneLabel}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
            <option value={ADD_NEW}>＋ {addLabel}</option>
          </select>

          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-text/50"
          />
        </div>
      )}
    </FieldShell>
  )
}
