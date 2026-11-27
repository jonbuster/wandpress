import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '../lib/utils'

export function CodeBlock({ code, language = 'tsx' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="relative group rounded-md overflow-hidden border border-wp-border-light bg-[#1d2327] text-white text-[12px] font-mono">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/15 bg-white/5">
        <span className="text-white/75 text-[12px]">{language}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${language} snippet`}
          className="flex items-center gap-1 text-white/80 hover:text-white transition-colors bg-transparent border-none cursor-pointer text-[12px] px-1.5 py-0.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-3.5 sm:p-4 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
        <code className="font-mono text-[12px]">{code}</code>
      </pre>
    </div>
  )
}

export function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-[20px] font-bold text-wp-text mb-1.5 mt-8 flex items-center gap-2 scroll-mt-14"
    >
      <a
        href={`#${id}`}
        aria-label={`Link to ${typeof children === 'string' ? children : id}`}
        className="text-wp-muted hover:text-wp-primary no-underline"
      >
        #
      </a>
      {children}
    </h2>
  )
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[14px] font-semibold text-wp-text mt-6 mb-2">{children}</h3>
}

export function Divider() {
  return <hr className="border-wp-border-light my-8" />
}

export function Demo({
  preview,
  code,
  className,
}: {
  preview: React.ReactNode
  code: string
  className?: string
}) {
  return (
    <div className={cn('grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6 items-start', className)}>
      <div className="rounded-md bg-wp-surface-alt/70 p-4 flex flex-wrap items-start gap-3">
        {preview}
      </div>
      <CodeBlock code={code} />
    </div>
  )
}
