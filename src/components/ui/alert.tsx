import * as React from 'react'
import { X } from 'lucide-react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const alertVariants = cva(
  'flex items-start gap-3 px-4 py-3 border border-wp-border-light border-l-4 rounded-r shadow-sm mb-4 transition-all',
  {
    variants: {
      variant: {
        default: 'border-l-wp-border bg-wp-surface',
        success: 'border-l-wp-success bg-wp-success-bg',
        warning: 'border-l-wp-warning bg-wp-warning-bg',
        error:   'border-l-wp-danger  bg-wp-danger-bg',
        info:    'border-l-wp-info    bg-wp-info-bg',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string
  onDismiss?: () => void
  dismissible?: boolean
}

function Alert({
  className,
  variant,
  title,
  children,
  onDismiss,
  dismissible = false,
  ...props
}: AlertProps) {
  const [visible, setVisible] = React.useState(true)

  if (!visible) return null

  const handleDismiss = () => {
    setVisible(false)
    onDismiss?.()
  }

  return (
    <div className={cn(alertVariants({ variant }), className)} role="alert" {...props}>
      <div className="flex-1 min-w-0">
        {title && (
          <p className="font-semibold text-[13px] text-wp-text mb-0.5">{title}</p>
        )}
        <div className="text-[13px] text-wp-text [&_a]:text-wp-link-hover [&_a]:underline">{children}</div>
      </div>
      {dismissible && (
        <button
          type="button"
          onClick={handleDismiss}
          className="flex-shrink-0 text-wp-muted hover:text-wp-text transition-colors p-1 -m-1 rounded bg-transparent border-none cursor-pointer leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
          aria-label="Dismiss"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}

export { Alert }
