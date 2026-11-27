import * as React from 'react'
import { cn } from '../../lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  inputSize?: 'sm' | 'default' | 'lg'
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, inputSize = 'default', error = false, ...props }, ref) => {
    return (
      <input
        type={type}
        aria-invalid={error || props['aria-invalid'] || undefined}
        className={cn(
          'block w-full rounded border bg-wp-surface text-wp-text',
          'placeholder:text-wp-muted',
          error
            ? 'border-wp-danger focus:outline-none focus:border-wp-danger focus:ring-1 focus:ring-wp-danger'
            : 'border-wp-border focus:outline-none focus:border-wp-primary focus:ring-1 focus:ring-wp-primary',
          'disabled:bg-wp-surface-alt disabled:text-wp-muted disabled:cursor-not-allowed',
          'transition-colors',
          inputSize === 'sm'      && 'h-8 sm:h-7 px-2 text-[14px] sm:text-[12px]',
          inputSize === 'default' && 'h-9 sm:h-8 px-2.5 text-[16px] sm:text-[13px]',
          inputSize === 'lg'      && 'h-10 px-3 text-[16px] sm:text-[14px]',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
