import * as React from 'react'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'

interface WelcomeBannerProps {
  heading: string
  headingAs?: 'h1' | 'h2'
  subheading?: React.ReactNode
  features?: Array<{
    icon: React.ReactNode
    title: string
    description: string
    link?: { href: string; label: string }
  }>
  onDismiss?: () => void
  className?: string
}

function WelcomeBanner({
  heading,
  headingAs = 'h2',
  subheading,
  features = [],
  onDismiss,
  className,
}: WelcomeBannerProps) {
  const [visible, setVisible] = React.useState(true)

  if (!visible) return null

  const handleDismiss = () => {
    setVisible(false)
    onDismiss?.()
  }

  const HeadingTag = headingAs
  const gridColsClass =
    features.length === 1
      ? 'grid-cols-1'
      : features.length === 2
        ? 'grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x'
        : 'grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x'

  return (
    <div
      className={cn(
        'bg-wp-surface border border-wp-border rounded shadow-sm overflow-hidden mb-5',
        className
      )}
    >
      {/* Hero */}
      <div className="relative bg-wp-dark px-5 py-6 sm:px-8 sm:py-9 text-white overflow-hidden border-b border-white/10">
        {onDismiss && (
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute top-3 right-3 sm:right-4 inline-flex items-center gap-1 text-white/80 hover:text-white hover:bg-white/10 text-[12px] min-h-[32px] px-2.5 py-1 rounded transition-colors bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <X size={13} />
            Dismiss
          </button>
        )}
        <HeadingTag className="text-[22px] sm:text-[28px] md:text-[32px] font-bold leading-tight tracking-tight mb-2 pr-20 sm:pr-24">
          {heading}
        </HeadingTag>
        {subheading && (
          <div className="text-[14px] text-white/85">{subheading}</div>
        )}
      </div>

      {/* Features grid */}
      {features.length > 0 && (
        <div
          className={cn(
            'grid divide-wp-border-light',
            gridColsClass
          )}
        >
          {features.map((f, i) => (
            <div key={i} className="p-4 sm:p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="inline-flex items-center justify-center w-8 h-8 bg-wp-surface-alt border border-wp-border-light text-wp-primary rounded shrink-0">
                  {f.icon}
                </span>
                <h3 className="text-[14px] font-semibold text-wp-text leading-snug">
                  {f.title}
                </h3>
              </div>
              <p className="text-[13px] text-wp-muted leading-relaxed mb-3 [text-wrap:pretty]">
                {f.description}
              </p>
              {f.link && (
                <a href={f.link.href} className="text-[13px] font-medium text-wp-link hover:text-wp-link-hover">
                  {f.link.label}
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { WelcomeBanner }
