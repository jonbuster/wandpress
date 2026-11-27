import { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { LLM_TXT } from '../llm-txt'
import { cn } from '../lib/utils'
import { CodeBlock, Divider, SectionHeading, SubHeading } from './doc-primitives'
import { WP_THEMES, type WpThemeId } from './nav-config'

export function ReferenceSections({
  theme,
  onThemeChange,
}: {
  theme: WpThemeId
  onThemeChange: (next: WpThemeId) => void
}) {
  const [copiedLlm, setCopiedLlm] = useState(false)

  return (
    <>
      <Divider />

      {/* ---- Navigation ---- */}
      <SectionHeading id="nav">Navigation</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        The <code className="bg-wp-surface-alt px-1 rounded text-wp-text">Topbar</code> and <code className="bg-wp-surface-alt px-1 rounded text-wp-text">Sidebar</code> work together responsively — passing <code className="bg-wp-surface-alt px-1 rounded text-wp-text">open</code> and <code className="bg-wp-surface-alt px-1 rounded text-wp-text">onOpenChange</code> turns the desktop rail into a slide-over drawer below <code className="bg-wp-surface-alt px-1 rounded text-wp-text">lg</code>, controlled by <code className="bg-wp-surface-alt px-1 rounded text-wp-text">TopbarMenuButton</code>.
      </p>
      <CodeBlock
        code={`import { useState } from 'react'
import {
  Topbar, TopbarMenuButton, TopbarBrand, TopbarNav, TopbarLink,
  Sidebar, SidebarSection, NavItem, NavLink, NavBadge
} from 'wandpress'

function AdminLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-wp-bg">
      <Topbar>
        <TopbarMenuButton open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
        <TopbarBrand href="/">MySite</TopbarBrand>
        <TopbarNav>
          <TopbarLink href="/dashboard" active>Dashboard</TopbarLink>
          <TopbarLink href="/posts">Posts</TopbarLink>
        </TopbarNav>
      </Topbar>

      <Sidebar open={menuOpen} onOpenChange={setMenuOpen}>
        <SidebarSection>
          <NavItem>
            <NavLink href="/posts" active onClick={() => setMenuOpen(false)}>
              Posts
              <NavBadge>3</NavBadge>
            </NavLink>
          </NavItem>
        </SidebarSection>
      </Sidebar>

      <main className="pt-11 md:pt-8 lg:pl-44">
        {children}
      </main>
    </div>
  )
}`}
      />

      <Divider />

      {/* ---- Theming ---- */}
      <SectionHeading id="theming">Theming &amp; Color Schemes</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        All colors are backed by RGB-channel CSS custom properties in <code className="bg-wp-surface-alt px-1 rounded text-wp-text">wandpress/wandpress.css</code>, so you can theme WandPress at runtime in plain CSS or switch between 6 built-in WordPress Admin Color Schemes via <code className="bg-wp-surface-alt px-1 rounded text-wp-text">data-wp-theme</code>.
      </p>

      <SubHeading>Try WordPress Admin Color Schemes Live</SubHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {WP_THEMES.map((preset) => {
          const isSelected = theme === preset.id
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onThemeChange(preset.id)}
              aria-pressed={isSelected}
              className={cn(
                'flex flex-col items-start gap-2.5 p-3.5 rounded border text-left bg-wp-surface transition-all cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary',
                isSelected
                  ? 'border-wp-primary ring-1 ring-wp-primary shadow-sm'
                  : 'border-wp-border-light hover:border-wp-border'
              )}
            >
              <div className="flex items-center justify-between w-full gap-2">
                <span className="text-[13px] font-semibold text-wp-text">{preset.label}</span>
                {isSelected && <Badge variant="primary">Active</Badge>}
              </div>
              <div className="flex w-full h-5 rounded-sm overflow-hidden border border-black/10">
                {preset.swatches.map((hex, i) => (
                  <span key={i} className="flex-1" style={{ backgroundColor: hex }} />
                ))}
              </div>
              <span className="text-[12px] text-wp-muted">{preset.description}</span>
            </button>
          )
        })}
      </div>

      <SubHeading>Core Palette Tokens</SubHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {[
          { name: '--wp-bg', hex: '#f0f0f1', label: 'Page background' },
          { name: '--wp-surface', hex: '#ffffff', label: 'Card surface' },
          { name: '--wp-border', hex: '#c3c4c7', label: 'Borders' },
          { name: '--wp-primary', hex: '#2271b1', label: 'WP Blue (primary)' },
          { name: '--wp-text', hex: '#1d2327', label: 'Body text' },
          { name: '--wp-muted', hex: '#646970', label: 'Muted text' },
          { name: '--wp-success-text', hex: '#007017', label: 'Success (AA text)' },
          { name: '--wp-warning-text', hex: '#946300', label: 'Warning (AA text)' },
          { name: '--wp-danger-text', hex: '#b32d2e', label: 'Danger (AA text)' },
        ].map(({ name, hex, label }) => (
          <div key={name} className="flex items-center gap-2.5 p-2.5 bg-wp-surface rounded border border-wp-border-light">
            <div
              className="w-8 h-8 rounded flex-shrink-0 border border-black/10"
              style={{ background: hex }}
            />
            <div className="min-w-0">
              <p className="text-[12px] font-mono text-wp-text truncate">{name}</p>
              <p className="text-[12px] text-wp-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <CodeBlock
        language="css"
        code={`/* Option 1: Apply a built-in WordPress Admin Color Scheme */
/* <html data-wp-theme="modern"> ("default" | "modern" | "light" | "midnight" | "coffee" | "ocean") */

/* Option 2: Override RGB channel variables in your global CSS */
:root {
  --wp-primary: 56 88 233;
  --wp-primary-hover: 33 69 230;
  --wp-link: 47 77 214;
}`}
      />

      <Divider />

      {/* ---- Installation ---- */}
      <SectionHeading id="installation">Installation</SectionHeading>

      <SubHeading>Option A: Install via npm (Recommended)</SubHeading>
      <p className="text-[13px] text-wp-muted mb-3">
        Install the pre-bundled library from the public npm registry:
      </p>
      <CodeBlock language="bash" code={`npm install wandpress`} />

      <p className="text-[13px] text-wp-muted mb-3 mt-4">
        Import the styles and components in your React or Next.js app:
      </p>
      <CodeBlock
        language="tsx"
        code={`import 'wandpress/wandpress.css'
import { Button, Card, CardHeader, CardTitle, CardContent, Input, Badge, PostsTableTemplate } from 'wandpress'`}
      />

      <div className="mt-8 mb-4">
        <SubHeading>Option B: Clone repository or copy components</SubHeading>
        <p className="text-[13px] text-wp-muted mb-3">
          WandPress also follows the shadcn/ui philosophy — you can clone the repository and own the component files directly in your project.
        </p>
      </div>

      <CodeBlock
        language="bash"
        code={`# Clone the public repo
git clone https://github.com/jonbuster/wandpress.git

# Or copy just the components you need from src/components/ui/`}
      />

      <Divider />

      {/* ---- llm.txt ---- */}
      <div id="llm-txt" className="scroll-mt-14">
        <SectionHeading id="llm-txt-heading">llm.txt — AI Agent Context</SectionHeading>
        <p className="text-[13px] text-wp-muted mb-4">
          A structured reference document optimized for LLMs, Cursor, Windsurf, Claude, and ChatGPT. Pass this context into your AI assistant prompt to generate accurate WandPress components and layouts.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              navigator.clipboard.writeText(LLM_TXT)
              setCopiedLlm(true)
              setTimeout(() => setCopiedLlm(false), 2000)
            }}
          >
            {copiedLlm ? <Check size={13} /> : <Copy size={13} />}
            <span>{copiedLlm ? 'Copied llm.txt!' : 'Copy Entire llm.txt'}</span>
          </Button>
          <Button asChild variant="secondary" size="sm">
            <a href="/llm.txt" target="_blank" rel="noreferrer">
              <ExternalLink size={13} />
              <span>View Raw /llm.txt ↗</span>
            </a>
          </Button>
          <Badge variant="info">llmstxt.org compatible</Badge>
        </div>

        <div className="relative group rounded-md overflow-hidden border border-wp-border-light bg-[#1d2327] text-white text-[12px] font-mono shadow-sm">
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/15 bg-white/5">
            <span className="text-white/85 text-[12px] font-mono">public/llm.txt</span>
            <span className="text-[12px] text-white/75">Markdown / Plain text</span>
          </div>
          <pre className="p-4 max-h-[500px] overflow-y-auto leading-relaxed whitespace-pre-wrap break-words select-text">
            <code className="text-emerald-300 font-mono text-[12px]">{LLM_TXT}</code>
          </pre>
        </div>
      </div>

      <Divider />

      {/* ---- Typography ---- */}
      <div id="typography">
        <SectionHeading id="typography-section">Typography &amp; HTML Elements</SectionHeading>
        <p className="text-[13px] text-wp-muted mb-6">
          Base HTML elements styled with the WandPress WordPress-admin aesthetic. These apply automatically to any content rendered inside WandPress layouts.
        </p>

        <SubHeading>Headings</SubHeading>
        <Card className="mb-6">
          <CardContent className="space-y-3 py-5">
            <p className="text-[32px] font-bold leading-tight text-wp-text">h1. Heading One</p>
            <p className="text-[26px] font-bold leading-tight text-wp-text">h2. Heading Two</p>
            <p className="text-[22px] font-bold leading-snug text-wp-text">h3. Heading Three</p>
            <p className="text-[18px] font-semibold leading-snug text-wp-text">h4. Heading Four</p>
            <p className="text-[15px] font-semibold leading-snug text-wp-text">h5. Heading Five</p>
            <p className="text-[13px] font-semibold leading-snug text-wp-muted uppercase tracking-wide">h6. Heading Six</p>
          </CardContent>
        </Card>
        <CodeBlock
          code={`<h1 className="text-[32px] font-bold text-wp-text">Heading One</h1>
<h2 className="text-[26px] font-bold text-wp-text">Heading Two</h2>
<h3 className="text-[22px] font-bold text-wp-text">Heading Three</h3>
<h4 className="text-[18px] font-semibold text-wp-text">Heading Four</h4>
<h5 className="text-[15px] font-semibold text-wp-text">Heading Five</h5>
<h6 className="text-[13px] font-semibold text-wp-muted uppercase tracking-wide">Heading Six</h6>`}
        />

        <SubHeading>Paragraph &amp; Lead Text</SubHeading>
        <Card className="mb-6">
          <CardContent className="space-y-4 py-5">
            <p className="text-[16px] text-wp-muted leading-relaxed">
              Lead paragraph. Used for introductory text or short descriptions that need slightly more prominence than body copy.
            </p>
            <p className="text-[13px] text-wp-text leading-relaxed">
              Body paragraph. WordPress admin uses 13px system-font body text at 1.5 line height. This is the default for all content areas, cards, and panels across the UI. Keep paragraphs short and scannable.
            </p>
            <p className="text-[12px] text-wp-muted leading-relaxed">
              Small / caption text. Used for meta information, timestamps, helper text, and secondary descriptions below form fields.
            </p>
          </CardContent>
        </Card>

        <SubHeading>Blockquote</SubHeading>
        <Card className="mb-6">
          <CardContent className="py-5">
            <blockquote className="border-l-4 border-wp-primary pl-4 py-1 text-[14px] text-wp-muted italic leading-relaxed">
              &ldquo;Code is like humor. When you have to explain it, it&apos;s bad.&rdquo;
              <footer className="mt-2 text-[12px] not-italic text-wp-muted font-medium">— Cory House</footer>
            </blockquote>
          </CardContent>
        </Card>

        <SubHeading>Inline Text &amp; Dividers</SubHeading>
        <Card className="mb-6">
          <CardContent className="py-5 space-y-4">
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-wp-text leading-relaxed">
              <div><strong className="font-semibold">Bold / strong</strong></div>
              <div><em className="italic">Italic / em</em></div>
              <div><u className="underline">Underline</u></div>
              <div><s className="line-through text-wp-muted">Strikethrough</s></div>
              <div><mark className="bg-yellow-200 text-yellow-900 px-1 rounded">Highlighted</mark></div>
              <div><kbd className="bg-wp-surface-alt border border-wp-border text-wp-text font-mono text-[11px] px-1.5 py-0.5 rounded shadow-sm">⌘ K</kbd> shortcut</div>
            </div>
            <hr className="border-wp-border-light" />
            <div className="flex flex-wrap items-center gap-6 text-[13px]">
              <a href="#dashboard" className="text-wp-link hover:text-wp-link-hover hover:underline">Default link</a>
              <a href="#installation" className="text-wp-link hover:text-wp-link-hover underline">Underlined link</a>
              <a href="#template-posts" className="text-wp-danger-text hover:underline">Destructive link</a>
              <a href="#theming" className="text-wp-muted hover:text-wp-text hover:underline">Muted link</a>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
