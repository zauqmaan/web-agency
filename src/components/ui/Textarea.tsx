'use client'

// Client Component for useId — see the note in Input.tsx.
import { useId } from 'react'
import { cn } from '@/lib/utils'
import FieldShell, { fieldControlClasses } from './Field'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helpText?: string
  wrapperClassName?: string
}

export default function Textarea({
  label,
  error,
  helpText,
  className,
  wrapperClassName,
  id: providedId,
  required,
  rows = 4,
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const id = providedId ?? generatedId
  const errorId = `${id}-error`
  const helpId = `${id}-help`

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
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : helpText ? helpId : undefined}
        // Vertical-only resize: free resize lets a user drag a textarea wider
        // than its container and break the form layout.
        className={cn(fieldControlClasses(Boolean(error), className), 'resize-y')}
        {...props}
      />
    </FieldShell>
  )
}
