'use client'

// Client Component for useId — see the note in Input.tsx.
import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import FieldShell, { fieldControlClasses } from './Field'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helpText?: string
  wrapperClassName?: string
  options: SelectOption[]
  /** Renders a disabled, empty-valued first option — so `required` can actually
   *  fail validation when the user never chose anything. */
  placeholder?: string
}

/**
 * A native <select>. Deliberately not a custom listbox: the native control gets
 * mobile wheel pickers, typeahead and screen-reader support for free, and a
 * hand-rolled replacement gets those wrong more often than not.
 */
export default function Select({
  label,
  error,
  helpText,
  className,
  wrapperClassName,
  options,
  placeholder,
  id: providedId,
  required,
  defaultValue,
  value,
  ...props
}: SelectProps) {
  const generatedId = useId()
  const id = providedId ?? generatedId
  const errorId = `${id}-error`
  const helpId = `${id}-help`

  // Uncontrolled selects need the placeholder selected initially; a controlled
  // select takes its value from the caller and must not be given a defaultValue.
  const isControlled = value !== undefined
  const resolvedDefault = isControlled
    ? undefined
    : (defaultValue ?? (placeholder ? '' : undefined))

  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      helpText={helpText}
      required={required}
      errorId={errorId}
      helpId={helpId}
      className={wrapperClassName}
    >
      <div className="relative">
        <select
          id={id}
          required={required}
          value={value}
          defaultValue={resolvedDefault}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helpText ? helpId : undefined}
          className={cn(
            fieldControlClasses(Boolean(error), className),
            // Room for the chevron, and the native arrow removed so there is
            // never a doubled-up arrow on Windows/Chrome.
            'appearance-none pr-10'
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-text/50"
        />
      </div>
    </FieldShell>
  )
}
