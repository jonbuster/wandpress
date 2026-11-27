import { cva } from 'class-variance-authority'

export const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2 py-0.5 text-[12px] font-medium leading-tight border whitespace-nowrap align-middle',
  {
    variants: {
      variant: {
        default:  'bg-wp-surface-alt text-wp-text border-wp-border',
        primary:  'bg-wp-primary text-white border-wp-primary',
        success:  'bg-wp-success-bg text-wp-success-text border-wp-success/50',
        warning:  'bg-wp-warning-bg text-wp-warning-text border-wp-warning/60',
        danger:   'bg-wp-danger-bg text-wp-danger-text border-wp-danger/50',
        info:     'bg-wp-info-bg text-wp-info-text border-wp-info/60',
        neutral:  'bg-wp-surface-alt text-wp-muted border-wp-border',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)
