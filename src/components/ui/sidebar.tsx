import * as React from 'react'
import { cn } from '../../lib/utils'

interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Controls drawer visibility below the `lg` breakpoint. Omit for static fixed sidebar. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, open, onOpenChange, children, ...props }, ref) => {
    const isResponsive = open !== undefined

    React.useEffect(() => {
      if (!isResponsive || !open) return
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onOpenChange?.(false)
        }
      }
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }, [isResponsive, open, onOpenChange])

    React.useEffect(() => {
      if (!isResponsive || !open) return
      if (typeof window === 'undefined' || window.innerWidth >= 1024) return
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = previousOverflow
      }
    }, [isResponsive, open])

    return (
      <>
        {isResponsive && open && (
          <div
            aria-hidden="true"
            onClick={() => onOpenChange?.(false)}
            className="fixed inset-0 top-11 md:top-8 z-40 bg-black/50 lg:hidden transition-opacity"
          />
        )}
        <aside
          ref={ref}
          aria-label="Sidebar navigation"
          className={cn(
            'fixed top-11 md:top-8 left-0 bottom-0 bg-wp-sidebar overflow-y-auto overflow-x-hidden pb-[env(safe-area-inset-bottom)]',
            isResponsive
              ? cn(
                  'w-64 max-w-[82vw] z-50 transition-transform duration-200 ease-out',
                  'lg:w-44 lg:max-w-none lg:z-40 lg:translate-x-0 lg:shadow-none',
                  open ? 'translate-x-0 shadow-lg' : '-translate-x-full shadow-none'
                )
              : 'w-44 z-40',
            className
          )}
          {...props}
        >
          {children}
        </aside>
      </>
    )
  }
)
Sidebar.displayName = 'Sidebar'

const SidebarSection = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('py-3', className)} {...props} />
  )
)
SidebarSection.displayName = 'SidebarSection'

const SidebarHeading = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        'px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-wp-sidebar-text/75',
        className
      )}
      {...props}
    />
  )
)
SidebarHeading.displayName = 'SidebarHeading'

const NavItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('block', className)} {...props} />
  )
)
NavItem.displayName = 'NavItem'

const NavLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { active?: boolean }
>(({ className, active, children, ...props }, ref) => (
  <a
    ref={ref}
    aria-current={active ? 'page' : undefined}
    className={cn(
      'flex items-center gap-3 px-4 py-2.5 lg:py-2 text-[13px] text-wp-sidebar-text',
      'no-underline hover:no-underline hover:bg-wp-sidebar-hover/[.08] hover:text-wp-topbar-brand',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wp-primary',
      'transition-colors leading-snug',
      active && 'bg-wp-sidebar-active-bg text-wp-sidebar-active-text hover:bg-wp-primary-hover hover:text-wp-sidebar-active-text',
      className
    )}
    {...props}
  >
    {children}
  </a>
))
NavLink.displayName = 'NavLink'

const NavBadge = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'ml-auto text-[11px] font-semibold bg-wp-danger text-white rounded-full px-1.5 py-px min-w-[18px] text-center tabular-nums',
        className
      )}
      {...props}
    />
  )
)
NavBadge.displayName = 'NavBadge'

const NavDivider = () => <div className="h-px bg-wp-sidebar-hover/[.10] my-1.5" />

export { Sidebar, SidebarSection, SidebarHeading, NavItem, NavLink, NavBadge, NavDivider }
