import * as React from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  inputSize?: 'sm' | 'default' | 'lg'
  onClear?: () => void
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, defaultValue, onChange, onClear, inputSize = 'default', ...props }, ref) => {
    const innerRef = React.useRef<HTMLInputElement>(null)
    const [internalVal, setInternalVal] = React.useState(() => String(defaultValue ?? ''))
    const isControlled = value !== undefined
    const currentVal = isControlled ? String(value) : internalVal

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      },
      [ref]
    )

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalVal(e.target.value)
      }
      onChange?.(e)
    }

    const handleClear = () => {
      if (!isControlled) {
        setInternalVal('')
        if (innerRef.current) {
          innerRef.current.value = ''
        }
      }
      onClear?.()
      innerRef.current?.focus()
    }

    return (
      <div className={cn('relative inline-flex items-center w-full max-w-sm', className)}>
        <Search
          size={inputSize === 'sm' ? 12 : 14}
          aria-hidden="true"
          className="absolute left-2.5 text-wp-muted pointer-events-none"
        />
        <input
          ref={setRefs}
          type="search"
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          className={cn(
            'w-full rounded border border-wp-border bg-wp-surface text-wp-text pl-8 pr-8 placeholder:text-wp-muted',
            'focus:outline-none focus:border-wp-primary focus:ring-1 focus:ring-wp-primary transition-colors',
            'disabled:bg-wp-surface-alt disabled:text-wp-muted disabled:cursor-not-allowed',
            '[&::-webkit-search-cancel-button]:hidden',
            inputSize === 'sm' && 'h-8 sm:h-7 text-[14px] sm:text-[12px] pl-7 pr-7',
            inputSize === 'default' && 'h-9 sm:h-8 text-[16px] sm:text-[13px]',
            inputSize === 'lg' && 'h-10 text-[16px] sm:text-[14px] pl-9 pr-9'
          )}
          {...props}
        />
        {currentVal && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-1.5 rounded-full p-1 text-wp-muted hover:text-wp-text hover:bg-wp-bg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
            title="Clear search"
          >
            <X size={13} />
          </button>
        )}
      </div>
    )
  }
)
SearchInput.displayName = 'SearchInput'

export { SearchInput }
