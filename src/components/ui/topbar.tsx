import * as React from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '../../lib/utils'

const Topbar = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        'fixed top-0 left-0 right-0 min-h-[44px] md:min-h-[32px] z-50 pt-[env(safe-area-inset-top)]',
        'flex items-center bg-wp-topbar text-wp-topbar-text border-b border-black/10',
        'text-[13px] px-2 sm:px-3 gap-2 sm:gap-4',
        className
      )}
      {...props}
    />
  )
)
Topbar.displayName = 'Topbar'

interface TopbarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  open?: boolean
}

const TopbarMenuButton = React.forwardRef<HTMLButtonElement, TopbarMenuButtonProps>(
  ({ className, open = false, children, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={open}
      className={cn(
        'inline-flex lg:hidden items-center justify-center h-11 w-11 -ml-1 rounded-sm shrink-0',
        'text-wp-topbar-text hover:text-wp-topbar-brand hover:bg-wp-sidebar-hover/[.08]',
        'transition-colors cursor-pointer bg-transparent border-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wp-primary',
        className
      )}
      {...props}
    >
      {children ?? (open ? <X size={18} /> : <Menu size={18} />)}
    </button>
  )
)
TopbarMenuButton.displayName = 'TopbarMenuButton'

const TopbarBrand = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ className, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        'flex items-center gap-2 font-semibold text-wp-topbar-brand text-[14px] shrink-0 rounded-sm px-1',
        'no-underline hover:no-underline hover:text-wp-topbar-brand',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary',
        className
      )}
      {...props}
    />
  )
)
TopbarBrand.displayName = 'TopbarBrand'

const TopbarNav = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="Primary navigation"
      className={cn(
        'hidden lg:flex items-center flex-1 min-w-0 overflow-x-auto wp-no-scrollbar',
        className
      )}
      {...props}
    />
  )
)
TopbarNav.displayName = 'TopbarNav'

const TopbarLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { active?: boolean }
>(({ className, active, ...props }, ref) => (
  <a
    ref={ref}
    aria-current={active ? 'page' : undefined}
    className={cn(
      'flex items-center h-11 md:h-8 px-2.5 sm:px-3 text-wp-topbar-text no-underline text-[12px] whitespace-nowrap shrink-0',
      'hover:bg-wp-sidebar-hover/[.08] hover:text-wp-topbar-brand hover:no-underline transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wp-primary',
      active && 'text-wp-topbar-brand font-medium',
      className
    )}
    {...props}
  />
))
TopbarLink.displayName = 'TopbarLink'

const TopbarRight = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center gap-1 ml-auto shrink-0', className)} {...props} />
  )
)
TopbarRight.displayName = 'TopbarRight'

export { Topbar, TopbarMenuButton, TopbarBrand, TopbarNav, TopbarLink, TopbarRight }
