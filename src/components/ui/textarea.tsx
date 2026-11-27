import * as React from 'react'
import { cn } from '../../lib/utils'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error = false, ...props }, ref) => {
    return (
      <textarea
        aria-invalid={error || props['aria-invalid'] || undefined}
        className={cn(
          'block w-full rounded border bg-wp-surface text-wp-text px-2.5 py-2 sm:py-1.5 text-[16px] sm:text-[13px]',
          'placeholder:text-wp-muted resize-vertical min-h-[80px]',
          error
            ? 'border-wp-danger focus:outline-none focus:border-wp-danger focus:ring-1 focus:ring-wp-danger'
            : 'border-wp-border focus:outline-none focus:border-wp-primary focus:ring-1 focus:ring-wp-primary',
          'disabled:bg-wp-surface-alt disabled:text-wp-muted disabled:cursor-not-allowed',
          'transition-colors',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea }
