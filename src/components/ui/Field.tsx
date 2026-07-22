import { cn } from '@/lib/utils'

/* Internal shell shared by Input, Textarea and Select — the label, help text
 * and error markup are identical across all three, and wiring them separately
 * three times is how aria-describedby quietly drifts out of sync.
 *
 * Not a public UI component; nothing outside this directory imports it. */

/** Control classes shared by every field. Error state is a fixed red, not a
 *  brand colour — a brand-tinted error is not reliably readable as an error. */
export function fieldControlClasses(hasError: boolean, className?: string) {
  return cn(
    'w-full rounded-md border bg-background px-3 py-2 text-text transition',
    'placeholder:text-text/40',
    'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary',
    'disabled:cursor-not-allowed disabled:opacity-50',
    hasError ? 'border-red-600' : 'border-text/25',
    className
  )
}

export interface FieldShellProps {
  id: string
  label?: string
  error?: string
  helpText?: string
  required?: boolean
  errorId: string
  helpId: string
  className?: string
  children: React.ReactNode
}

export default function FieldShell({
  id,
  label,
  error,
  helpText,
  required,
  errorId,
  helpId,
  className,
  children,
}: FieldShellProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label ? (
        <label htmlFor={id} className="text-sm font-medium text-text">
          {label}
          {required ? (
            <span className="ml-0.5 text-red-600" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {children}

      {/* Help text is hidden once there is an error, so the description the
       *  error message replaces is not also announced. */}
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : helpText ? (
        <p id={helpId} className="text-sm text-text/60">
          {helpText}
        </p>
      ) : null}
    </div>
  )
}
