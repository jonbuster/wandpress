import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded text-[13px] font-normal leading-none cursor-pointer transition-colors active:translate-y-[0.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-60 select-none no-underline hover:no-underline',
  {
    variants: {
      variant: {
        primary:   'bg-wp-primary border border-wp-primary text-white hover:bg-wp-primary-hover hover:border-wp-primary-hover hover:text-white',
        secondary: 'bg-wp-surface border border-wp-primary text-wp-primary hover:bg-wp-primary-light hover:border-wp-primary-hover hover:text-wp-primary-hover',
        danger:    'bg-wp-danger border border-wp-danger text-white hover:bg-red-700 hover:border-red-700 hover:text-white',
        ghost:     'bg-transparent border border-wp-border text-wp-text hover:bg-wp-bg hover:text-wp-text',
        link:      'bg-transparent border-transparent text-wp-link underline hover:text-wp-link-hover px-0 active:translate-y-0',
      },
      size: {
        sm:      'min-h-[32px] sm:min-h-0 h-8 sm:h-7 px-2.5 sm:px-2 text-[12px]',
        default: 'min-h-[36px] sm:min-h-0 h-9 sm:h-8 px-3 py-1',
        lg:      'h-10 px-5 text-[14px]',
        icon:    'h-9 w-9 sm:h-8 sm:w-8 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)
