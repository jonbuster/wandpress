import * as React from 'react'
import { PanelLeftOpen } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Badge } from './badge'
import { CardControl } from './card'
import { Skeleton } from './spinner'

export type KanbanAccent = 'default' | 'primary' | 'info' | 'warning' | 'success' | 'danger'
export type KanbanCardTone = 'default' | 'urgent' | 'high' | 'focus'
export type KanbanDensity = 'comfortable' | 'compact'

const KanbanBoardContext = React.createContext<{ density: KanbanDensity }>({
  density: 'comfortable',
})

const accentBorderTopMap: Record<KanbanAccent, string> = {
  default: 'border-t-wp-border',
  primary: 'border-t-wp-primary',
  info:    'border-t-wp-info',
  warning: 'border-t-wp-warning',
  success: 'border-t-wp-success',
  danger:  'border-t-wp-danger',
}

const accentDotMap: Record<KanbanAccent, string> = {
  default: 'bg-wp-muted',
  primary: 'bg-wp-primary',
  info:    'bg-wp-info',
  warning: 'bg-wp-warning',
  success: 'bg-wp-success',
  danger:  'bg-wp-danger',
}

const cardToneMap: Record<KanbanCardTone, string> = {
  default: 'border-wp-border bg-wp-surface',
  urgent:  'border-wp-danger/55 bg-wp-danger-bg/25',
  high:    'border-wp-warning/65 bg-wp-surface',
  focus:   'border-wp-primary bg-wp-primary-light/15',
}

/* ---- Board ---- */
interface KanbanBoardProps extends React.HTMLAttributes<HTMLDivElement> {
  density?: KanbanDensity
}

const KanbanBoard = React.forwardRef<HTMLDivElement, KanbanBoardProps>(
  ({ className, density = 'comfortable', children, ...props }, ref) => (
    <KanbanBoardContext.Provider value={{ density }}>
      <div
        ref={ref}
        className={cn('flex items-start gap-3 overflow-x-auto pb-2', className)}
        {...props}
      >
        {children}
      </div>
    </KanbanBoardContext.Provider>
  )
)
KanbanBoard.displayName = 'KanbanBoard'

/* ---- Column ---- */
interface KanbanColumnProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: KanbanAccent
  isOver?: boolean
  collapsed?: boolean
  collapsedTitle?: string
  collapsedCount?: number
  onExpand?: () => void
}

const KanbanColumn = React.forwardRef<HTMLDivElement, KanbanColumnProps>(
  (
    {
      className,
      accent = 'default',
      isOver = false,
      collapsed = false,
      collapsedTitle,
      collapsedCount,
      onExpand,
      children,
      ...props
    },
    ref
  ) => {
    if (collapsed) {
      return (
        <div
          ref={ref}
          className={cn(
            'bg-wp-surface-alt border border-wp-border border-t-2 rounded shadow-sm overflow-hidden',
            'flex flex-col items-center py-2.5 px-1.5 gap-3 w-11 min-w-[44px] lg:w-11 lg:flex-none shrink-0 min-h-[320px]',
            'transition-colors duration-150 motion-reduce:transition-none hover:bg-wp-surface',
            accentBorderTopMap[accent],
            isOver && 'border-wp-primary bg-wp-primary-light/20 ring-1 ring-wp-primary/30',
            className
          )}
          {...props}
        >
          <CardControl
            onClick={onExpand}
            aria-label={collapsedTitle ? `Expand ${collapsedTitle} column` : 'Expand column'}
            title={collapsedTitle ? `Expand ${collapsedTitle}` : 'Expand column'}
          >
            <PanelLeftOpen size={14} />
          </CardControl>
          {typeof collapsedCount === 'number' && (
            <Badge variant="neutral" className="px-1.5 py-0 text-[11px] tabular-nums">
              {collapsedCount}
            </Badge>
          )}
          {collapsedTitle && (
            <button
              type="button"
              onClick={onExpand}
              className="mt-1 [writing-mode:vertical-rl] rotate-180 text-[13px] font-semibold text-wp-text hover:text-wp-link bg-transparent border-none p-1 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary rounded-sm"
            >
              {collapsedTitle}
            </button>
          )}
        </div>
      )
    }

    return (
      <section
        ref={ref}
        aria-label={typeof collapsedTitle === 'string' ? collapsedTitle : undefined}
        className={cn(
          'bg-wp-surface-alt border border-wp-border border-t-2 rounded shadow-sm overflow-hidden',
          'flex flex-col min-w-[248px] w-[264px] lg:min-w-[208px] lg:w-auto lg:flex-1 shrink-0',
          'transition-colors duration-150 motion-reduce:transition-none',
          accentBorderTopMap[accent],
          isOver && 'border-wp-primary bg-wp-primary-light/20 ring-1 ring-wp-primary/30',
          className
        )}
        {...props}
      >
        {children}
      </section>
    )
  }
)
KanbanColumn.displayName = 'KanbanColumn'

/* ---- Column Header ---- */
interface KanbanColumnHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
  count?: number
  wipLimit?: number
  accent?: KanbanAccent
  actions?: React.ReactNode
}

const KanbanColumnHeader = React.forwardRef<HTMLDivElement, KanbanColumnHeaderProps>(
  ({ className, title, count, wipLimit, accent = 'default', actions, ...props }, ref) => {
    const overLimit = typeof count === 'number' && typeof wipLimit === 'number' && count > wipLimit
    const atLimit = typeof count === 'number' && typeof wipLimit === 'number' && count === wipLimit
    const badgeVariant = overLimit ? 'danger' : atLimit ? 'warning' : 'neutral'

    return (
      <div
        ref={ref}
        className={cn(
          'bg-wp-surface border-b border-wp-border-light px-2.5 py-2 flex items-center justify-between gap-1.5',
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className={cn('w-2 h-2 rounded-full shrink-0', accentDotMap[accent])}
          />
          <h3 className="text-[13px] font-semibold text-wp-text leading-snug truncate">
            {title}
          </h3>
          {typeof count === 'number' && (
            <Badge
              variant={badgeVariant}
              className="px-1.5 py-0 text-[11px] tabular-nums shrink-0"
              title={
                typeof wipLimit === 'number'
                  ? overLimit
                    ? `WIP limit exceeded (${count} of ${wipLimit})`
                    : `WIP limit: ${count} of ${wipLimit}`
                  : undefined
              }
            >
              {typeof wipLimit === 'number' ? `${count}/${wipLimit}` : count}
            </Badge>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-0.5 shrink-0">{actions}</div>
        )}
      </div>
    )
  }
)
KanbanColumnHeader.displayName = 'KanbanColumnHeader'

/* ---- Column Content ---- */
const KanbanColumnContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { density } = React.useContext(KanbanBoardContext)
    return (
      <div
        ref={ref}
        className={cn(
          'flex-1 flex flex-col min-h-[112px]',
          density === 'compact' ? 'gap-1.5 p-2' : 'gap-2 p-2.5',
          className
        )}
        {...props}
      />
    )
  }
)
KanbanColumnContent.displayName = 'KanbanColumnContent'

/* ---- Column Footer ---- */
const KanbanColumnFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { density } = React.useContext(KanbanBoardContext)
    return (
      <div
        ref={ref}
        className={cn(
          density === 'compact' ? 'px-2 pb-2 pt-0.5' : 'px-2.5 pb-2.5 pt-0.5',
          className
        )}
        {...props}
      />
    )
  }
)
KanbanColumnFooter.displayName = 'KanbanColumnFooter'

/* ---- Card ---- */
interface KanbanCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: KanbanCardTone
  isDragging?: boolean
}

const KanbanCard = React.forwardRef<HTMLDivElement, KanbanCardProps>(
  ({ className, tone = 'default', isDragging = false, ...props }, ref) => {
    const { density } = React.useContext(KanbanBoardContext)
    return (
      <div
        ref={ref}
        className={cn(
          'group relative border rounded shadow-sm text-left',
          'transition-colors duration-150 motion-reduce:transition-none',
          'hover:border-wp-primary/60',
          'focus-within:ring-2 focus-within:ring-wp-primary focus-within:ring-offset-1',
          cardToneMap[tone],
          density === 'compact' ? 'p-2 space-y-1.5' : 'p-2.5 space-y-2',
          isDragging && 'opacity-45 border-dashed border-wp-primary shadow-none',
          className
        )}
        {...props}
      />
    )
  }
)
KanbanCard.displayName = 'KanbanCard'

/* ---- Card Subcomponents ---- */
const KanbanCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-between gap-1.5 text-[11px] text-wp-muted tabular-nums',
        className
      )}
      {...props}
    />
  )
)
KanbanCardHeader.displayName = 'KanbanCardHeader'

const KanbanCardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h4
      ref={ref}
      className={cn(
        'text-[13px] font-semibold text-wp-text leading-snug line-clamp-2',
        className
      )}
      {...props}
    />
  )
)
KanbanCardTitle.displayName = 'KanbanCardTitle'

const KanbanCardMeta = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-wrap items-center gap-1.5', className)}
      {...props}
    />
  )
)
KanbanCardMeta.displayName = 'KanbanCardMeta'

const KanbanCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-between gap-2 pt-1.5 border-t border-wp-border-light/70 text-[12px] text-wp-muted tabular-nums',
        className
      )}
      {...props}
    />
  )
)
KanbanCardFooter.displayName = 'KanbanCardFooter'

/* ---- Drop Placeholder ---- */
interface KanbanDropPlaceholderProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
}

const KanbanDropPlaceholder = React.forwardRef<HTMLDivElement, KanbanDropPlaceholderProps>(
  ({ className, label = 'Drop here', ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'h-14 rounded border border-dashed border-wp-primary/70 bg-wp-primary-light/25',
        'flex items-center justify-center text-[12px] font-medium text-wp-primary pointer-events-none select-none',
        className
      )}
      {...props}
    >
      {label}
    </div>
  )
)
KanbanDropPlaceholder.displayName = 'KanbanDropPlaceholder'

/* ---- Empty Column ---- */
interface KanbanEmptyColumnProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string
  action?: React.ReactNode
}

const KanbanEmptyColumn = React.forwardRef<HTMLDivElement, KanbanEmptyColumnProps>(
  ({ className, message = 'Drop an item here or add one', action, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center justify-center text-center rounded border border-dashed border-wp-border bg-wp-surface/60 px-3 py-6 text-[12px] text-wp-muted',
        className
      )}
      {...props}
    >
      <p className="max-w-[20ch] leading-relaxed">{message}</p>
      {action && <div className="mt-2.5">{action}</div>}
    </div>
  )
)
KanbanEmptyColumn.displayName = 'KanbanEmptyColumn'

/* ---- Column Skeleton ---- */
interface KanbanColumnSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  cards?: number
  accent?: KanbanAccent
}

function KanbanColumnSkeleton({
  cards = 2,
  accent = 'default',
  className,
  ...props
}: KanbanColumnSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading column"
      className={cn(
        'bg-wp-surface-alt border border-wp-border border-t-2 rounded shadow-sm overflow-hidden',
        'flex flex-col min-w-[248px] w-[264px] lg:min-w-[208px] lg:w-auto lg:flex-1 shrink-0',
        accentBorderTopMap[accent],
        className
      )}
      {...props}
    >
      <div className="bg-wp-surface border-b border-wp-border-light px-3 py-2.5 flex items-center justify-between gap-2">
        <Skeleton variant="rect" width="110px" height="14px" />
        <Skeleton variant="rect" width="26px" height="16px" className="rounded-full" />
      </div>
      <div className="p-2.5 space-y-2">
        {Array.from({ length: cards }).map((_, i) => (
          <div
            key={i}
            className="bg-wp-surface border border-wp-border rounded p-2.5 space-y-2 shadow-sm"
          >
            <Skeleton variant="rect" width="52px" height="10px" />
            <Skeleton variant="text" lines={2} />
            <div className="flex items-center justify-between pt-1.5 border-t border-wp-border-light/70">
              <Skeleton variant="rect" width="64px" height="12px" />
              <Skeleton variant="circle" width="24px" height="24px" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export {
  KanbanBoard,
  KanbanColumn,
  KanbanColumnHeader,
  KanbanColumnContent,
  KanbanColumnFooter,
  KanbanCard,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanCardMeta,
  KanbanCardFooter,
  KanbanDropPlaceholder,
  KanbanEmptyColumn,
  KanbanColumnSkeleton,
}
