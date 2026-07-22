'use client'

// Client Component for useId, which generates the label/error/describedby ids.
// Every real use of this sits inside a React Hook Form, which is a Client
// Component regardless — so this costs nothing extra at the boundary.
import { useId } from 'react'
import FieldShell, { fieldControlClasses } from './Field'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  /** Validation message. Present ⇒ the control is marked aria-invalid. */
  error?: string
  helpText?: string
  /** Wrapper classes. `className` styles the <input> itself. */
  wrapperClassName?: string
}

export default function Input({
  label,
  error,
  helpText,
  className,
  wrapperClassName,
  id: providedId,
  required,
  ...props
}: InputProps) {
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
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : helpText ? helpId : undefined}
        className={fieldControlClasses(Boolean(error), className)}
        {...props}
      />
    </FieldShell>
  )
}
