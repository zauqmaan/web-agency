'use client'

// Deliberately not built on ui/Field's FieldShell — that shell styles its
// label, input and focus ring with the site's own --brand-* tokens, which
// would be actively confusing on a control whose whole job is *picking* those
// tokens. Neutral slate throughout, like the rest of the dashboard chrome.
import { useId } from 'react'
import { isValidHexColor, normalizeHexColorInput } from '@/lib/colors'
import { cn } from '@/lib/utils'

export interface ColorPickerProps {
  label: string
  /** Hex string the field currently holds — may be empty or mid-edit/invalid;
   *  the swatch falls back to white rather than fighting the text input over it. */
  value: string
  onChange: (value: string) => void
  /** Forwarded from RHF's Controller field — normalizeHexColorInput() runs
   *  first, on blur, so "1d4ed8" becomes "#1d4ed8" without waiting for Save. */
  onBlur?: () => void
  error?: string
  helpText?: string
}

/** #RGB -> #RRGGBB. The native <input type="color"> only accepts 6-digit hex. */
function toSwatchValue(value: string): string {
  const trimmed = value.trim()
  if (!isValidHexColor(trimmed)) return '#ffffff'
  if (trimmed.length === 4) {
    return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`
  }
  return trimmed
}

export default function ColorPicker({
  label,
  value,
  onChange,
  onBlur,
  error,
  helpText,
}: ColorPickerProps) {
  const id = useId()
  const errorId = `${id}-error`

  function handleTextBlur() {
    const normalized = normalizeHexColorInput(value)
    if (normalized !== value) onChange(normalized)
    onBlur?.()
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="flex items-center gap-2">
        <input
          type="color"
          aria-label={`${label} swatch`}
          value={toSwatchValue(value)}
          onChange={(e) => onChange(e.target.value)}
          className="size-9 shrink-0 cursor-pointer rounded border border-slate-300 bg-white p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        />
        <input
          id={id}
          type="text"
          inputMode="text"
          spellCheck={false}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={handleTextBlur}
          placeholder="#1D4ED8"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'w-32 rounded-md border bg-white px-3 py-1.5 font-mono text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500',
            error ? 'border-red-400' : 'border-slate-300'
          )}
        />
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-red-600">
          {error}
        </p>
      ) : helpText ? (
        <p className="text-xs text-slate-500">{helpText}</p>
      ) : null}
    </div>
  )
}
