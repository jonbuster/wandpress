import { useEffect, useState } from 'react'
import {
  Activity, Bell, Check, CheckSquare, ChevronDown, ChevronRight,
  Command as CommandIcon, Copy, Download, ExternalLink, FileText, Filter,
  FolderOpen, Globe, HelpCircle, Kanban, Layers, LayoutDashboard, MessageSquare,
  MoreHorizontal, Newspaper, Palette, PanelRight, Pen, Search, Settings,
  Shield, SlidersHorizontal, Sparkles, Star, Type, UploadCloud, Users, Zap,
} from 'lucide-react'

import { Button } from './components/ui/button'
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput,
  CommandItem, CommandList, CommandSeparator, CommandShortcut,
} from './components/ui/command'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuLabel,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './components/ui/dropdown-menu'
import { NavBadge, NavDivider, NavItem, NavLink, Sidebar, SidebarSection } from './components/ui/sidebar'
import { Topbar, TopbarBrand, TopbarLink, TopbarMenuButton, TopbarNav, TopbarRight } from './components/ui/topbar'
import { WelcomeBanner } from './components/ui/welcome-banner'
import { CoreSections } from './docs/sections-core'
import { InteractiveSections } from './docs/sections-interactive'
import { ReferenceSections } from './docs/sections-reference'
import {
  COMPONENT_NAV_ITEMS, TEMPLATE_NAV_ITEMS, TOPBAR_LINKS,
  WP_THEMES, type NavItemIconKey, type WpThemeId,
} from './docs/nav-config'
import { KanbanBoardTemplate } from './templates/kanban-board-template'
import { PostsTableTemplate } from './templates/posts-table-template'
import { SettingsScreenTemplate } from './templates/settings-screen-template'

function renderNavIcon(key: NavItemIconKey) {
  const icons: Record<NavItemIconKey, React.ReactNode> = {
    templates: <LayoutDashboard size={16} />,
    posts: <FileText size={16} />,
    kanban: <Kanban size={16} />,
    settings: <Settings size={16} />,
    components: <Zap size={16} />,
    card: <FileText size={16} />,
    button: <Activity size={16} />,
    badge: <Shield size={16} />,
    avatar: <Users size={16} />,
    alert: <MessageSquare size={16} />,
    dialog: <Globe size={16} />,
    sheet: <PanelRight size={16} />,
    tabs: <LayoutDashboard size={16} />,
    dropdown: <ChevronDown size={16} />,
    toast: <Bell size={16} />,
    switch: <Zap size={16} />,
    checkbox: <CheckSquare size={16} />,
    spinner: <Star size={16} />,
    pagination: <MoreHorizontal size={16} />,
    tooltip: <HelpCircle size={16} />,
    popover: <SlidersHorizontal size={16} />,
    select: <Filter size={16} />,
    search: <Search size={16} />,
    breadcrumb: <ChevronRight size={16} />,
    progress: <Activity size={16} />,
    empty: <FolderOpen size={16} />,
    accordion: <Layers size={16} />,
    media: <UploadCloud size={16} />,
    command: <CommandIcon size={16} />,
    form: <Pen size={16} />,
    table: <Newspaper size={16} />,
    nav: <Users size={16} />,
    typography: <Type size={16} />,
    theming: <Palette size={16} />,
    installation: <Download size={16} />,
    llm: <Sparkles size={16} />,
  }
  return icons[key]
}

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [copiedInstall, setCopiedInstall] = useState(false)
  const [theme, setTheme] = useState<WpThemeId>(() => {
    if (typeof window === 'undefined') return 'default'
    const stored = window.localStorage.getItem('wandpress-theme') as WpThemeId | null
    return WP_THEMES.some((t) => t.id === stored) ? (stored as WpThemeId) : 'default'
  })

  useEffect(() => {
    if (theme === 'default') {
      document.documentElement.removeAttribute('data-wp-theme')
    } else {
      document.documentElement.setAttribute('data-wp-theme', theme)
    }
    window.localStorage.setItem('wandpress-theme', theme)
  }, [theme])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setCommandOpen((open) => !open)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  useEffect(() => {
    const sectionIds = [
      'dashboard',
      ...TEMPLATE_NAV_ITEMS.map((i) => i.id),
      ...COMPONENT_NAV_ITEMS.map((i) => i.id),
    ]
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id)
        }
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const navigateToSection = (id: string) => {
    setActiveNav(id)
    setMobileMenuOpen(false)
    setCommandOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `#${id}`)
    } else {
      window.location.hash = `#${id}`
    }
  }

  return (
    <div className="min-h-screen bg-wp-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[110] focus:px-3 focus:py-2 focus:rounded focus:bg-wp-primary focus:text-white focus:text-[13px] focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* ---- Topbar ---- */}
      <Topbar>
        <TopbarMenuButton
          open={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        />
        <TopbarBrand href="#dashboard" onClick={() => setActiveNav('dashboard')}>
          <div className="w-5 h-5 bg-wp-primary rounded flex items-center justify-center">
            <span className="text-white font-bold text-[11px]">W</span>
          </div>
          <span>WandPress</span>
        </TopbarBrand>

        <TopbarNav>
          {TOPBAR_LINKS.map((item) => {
            const targetId = item.href.slice(1)
            return (
              <TopbarLink
                key={item.label}
                href={item.href}
                active={activeNav === targetId}
                onClick={() => setActiveNav(targetId)}
              >
                {item.label}
              </TopbarLink>
            )
          })}
        </TopbarNav>

        <TopbarRight>
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Open quick search (Command+K)"
            className="inline-flex items-center gap-1.5 px-2.5 h-8 sm:h-6 text-[12px] text-wp-topbar-text bg-wp-sidebar-hover/[.09] hover:bg-wp-sidebar-hover/[.16] hover:text-wp-topbar-brand rounded transition-colors cursor-pointer border-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
            title="Search command palette (⌘K)"
          >
            <Search size={13} />
            <span className="hidden sm:inline">Quick search...</span>
            <kbd className="hidden md:inline bg-black/25 px-1 py-px rounded text-[10px] font-mono">⌘K</kbd>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Switch color scheme"
                className="inline-flex items-center gap-1.5 px-2 h-8 sm:h-6 text-[12px] text-wp-topbar-text hover:bg-wp-sidebar-hover/[.09] hover:text-wp-topbar-brand rounded transition-colors cursor-pointer border-none bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
                title="Switch WordPress Admin Color Scheme"
              >
                <Palette size={13} />
                <span className="hidden md:inline capitalize">{theme}</span>
                <ChevronDown size={12} className="opacity-70" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Admin Color Scheme</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={theme}
                onValueChange={(val) => setTheme(val as WpThemeId)}
              >
                {WP_THEMES.map((preset) => (
                  <DropdownMenuRadioItem key={preset.id} value={preset.id} className="gap-2">
                    <span
                      className="inline-block w-3 h-3 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: preset.swatches[2] }}
                    />
                    <span>{preset.label}</span>
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <TopbarLink
            href="https://github.com/jonbuster/wandpress"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="hidden sm:flex items-center gap-1.5"
          >
            <Globe size={13} />
            <span>GitHub ↗</span>
          </TopbarLink>
        </TopbarRight>
      </Topbar>

      {/* ---- Sidebar ---- */}
      <Sidebar open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SidebarSection>
          {TEMPLATE_NAV_ITEMS.map(({ id, label, icon }) => (
            <NavItem key={id}>
              <NavLink
                href={`#${id}`}
                active={activeNav === id}
                onClick={() => {
                  setActiveNav(id)
                  setMobileMenuOpen(false)
                }}
              >
                {renderNavIcon(icon)}
                <span>{label}</span>
              </NavLink>
            </NavItem>
          ))}
          <NavDivider />
          {COMPONENT_NAV_ITEMS.map(({ id, label, icon, badge }) => (
            <NavItem key={id}>
              <NavLink
                href={`#${id}`}
                active={activeNav === id}
                onClick={() => {
                  setActiveNav(id)
                  setMobileMenuOpen(false)
                }}
              >
                {renderNavIcon(icon)}
                <span className="truncate">{label}</span>
                {badge && <NavBadge>{badge}</NavBadge>}
              </NavLink>
            </NavItem>
          ))}
          <NavDivider />
          <NavItem>
            <NavLink
              href="https://github.com/jonbuster/wandpress"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Globe size={16} />
              <span>GitHub ↗</span>
            </NavLink>
          </NavItem>
        </SidebarSection>
      </Sidebar>

      {/* ---- Page Content ---- */}
      <main id="main-content" className="pt-11 md:pt-8 lg:pl-44 min-h-screen">
        <div className="max-w-5xl px-4 py-5 sm:px-6 sm:py-6">
          {/* ================================================================
              DASHBOARD OVERVIEW
              ================================================================ */}
          <div id="dashboard" className="scroll-mt-14">
            <h1 className="text-[22px] sm:text-[24px] font-bold text-wp-text mb-1">WandPress</h1>
            <p className="text-wp-muted mb-6 text-[13px] max-w-[68ch] leading-relaxed">
              A WordPress admin-inspired React + Radix UI component library. Drop in accessible components that match the WP dashboard — with TypeScript support, runtime CSS theming, and mobile-ready layouts.
            </p>

            <WelcomeBanner
              heading="Welcome to WandPress!"
              headingAs="h2"
              subheading={
                <div className="space-y-3 mt-2">
                  <p className="text-[13px] sm:text-[14px] text-white/85 max-w-[62ch] [text-wrap:pretty]">
                    A WordPress admin design system for React. Built with Radix UI, Tailwind CSS, and&nbsp;TypeScript.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText('npm install wandpress')
                        setCopiedInstall(true)
                        setTimeout(() => setCopiedInstall(false), 2000)
                      }}
                      className="inline-flex items-center gap-2 min-h-[36px] sm:min-h-[32px] px-3 py-1.5 rounded bg-black/40 hover:bg-black/60 border border-white/25 text-white text-[12px] font-mono transition-colors cursor-pointer select-none max-w-full whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      title="Click to copy install command"
                    >
                      <span className="text-white/60">$</span>
                      <span className="text-emerald-300 font-medium">npm install wandpress</span>
                      {copiedInstall ? (
                        <Check size={13} className="text-emerald-300 ml-1 shrink-0" />
                      ) : (
                        <Copy size={13} className="text-white/70 ml-1 shrink-0" />
                      )}
                    </button>

                    <Button asChild variant="primary" size="default">
                      <a
                        href="https://www.npmjs.com/package/wandpress"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Download size={14} />
                        <span>npm v1.0.2</span>
                        <ExternalLink size={12} className="opacity-80" />
                      </a>
                    </Button>

                    <Button asChild variant="secondary" size="default">
                      <a
                        href="https://github.com/jonbuster/wandpress"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Globe size={14} />
                        <span>GitHub Repo</span>
                        <ExternalLink size={12} className="opacity-80" />
                      </a>
                    </Button>

                    <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto pt-1 sm:pt-0">
                      <a href="#installation" className="text-[12px] text-white/90 hover:text-white underline transition-colors">
                        Installation Guide →
                      </a>
                      <span aria-hidden="true" className="text-white/40">·</span>
                      <a href="#llm-txt" className="text-[12px] text-white/90 hover:text-white underline transition-colors">
                        llm.txt (AI Prompt) →
                      </a>
                    </div>
                  </div>
                </div>
              }
              onDismiss={() => {}}
              features={[
                {
                  icon: <Zap size={16} />,
                  title: 'Install via npm',
                  description: 'Ready to import in any React or Next.js app with CSS custom property theming and dual ESM/CJS bundles.',
                  link: { href: 'https://www.npmjs.com/package/wandpress', label: 'View on npmjs.com ↗' },
                },
                {
                  icon: <LayoutDashboard size={16} />,
                  title: 'Full Admin Templates',
                  description: 'Interactive Posts Table with bulk actions, mobile disclosure rows, and a tabbed Settings Screen.',
                  link: { href: '#templates', label: 'Explore templates →' },
                },
                {
                  icon: <Globe size={16} />,
                  title: 'Open Source (MIT)',
                  description: 'Public repository hosted on GitHub. Free for personal and commercial applications.',
                  link: { href: 'https://github.com/jonbuster/wandpress', label: 'View GitHub repo ↗' },
                },
              ]}
            />

            {/* Full Admin Page Templates */}
            <div id="templates" className="mt-8 space-y-10 scroll-mt-14">
              <section aria-labelledby="template-posts">
                <h2 id="template-posts" className="text-[20px] font-bold text-wp-text mb-1.5 scroll-mt-14">
                  Posts List View
                </h2>
                <p className="text-[13px] text-wp-muted mb-4 max-w-[68ch]">
                  Interactive WordPress post management table with status filtering tabs, working bulk actions, date &amp; category filters, live search, responsive mobile row disclosure, inline Quick-Edit, and pagination.
                </p>
                <PostsTableTemplate />
              </section>

              <section aria-labelledby="template-kanban" className="pt-6 border-t border-wp-border-light">
                <h2 id="template-kanban" className="text-[20px] font-bold text-wp-text mb-1.5 scroll-mt-14">
                  Editorial Kanban Board
                </h2>
                <p className="text-[13px] text-wp-muted mb-4 max-w-[68ch]">
                  WordPress-aligned meta-box Kanban workflow with drag-and-drop &amp; keyboard move menus, WIP limits, collapsible columns, inline quick-add, Screen Options popover, and a Gutenberg-style right inspector drawer.
                </p>
                <KanbanBoardTemplate />
              </section>

              <section aria-labelledby="template-settings" className="pt-6 border-t border-wp-border-light">
                <h2 id="template-settings" className="text-[20px] font-bold text-wp-text mb-1.5 scroll-mt-14">
                  Settings Screen
                </h2>
                <p className="text-[13px] text-wp-muted mb-4 max-w-[68ch]">
                  Full WordPress administration settings interface with scrollable tabs (General, Writing, Reading, Discussion, Permalinks), accessible form labels, role selects, radio groups, switch toggles, and save toast notifications.
                </p>
                <SettingsScreenTemplate />
              </section>
            </div>
          </div>

          <hr className="border-wp-border-light my-8" />

          {/* ================================================================
              COMPONENTS DOCS
              ================================================================ */}
          <div id="components" className="scroll-mt-14">
            <CoreSections />
            <InteractiveSections onOpenCommand={() => setCommandOpen(true)} />
            <ReferenceSections theme={theme} onThemeChange={setTheme} />
          </div>

          {/* Footer */}
          <footer className="mt-16 pb-12 text-center text-[12px] text-wp-muted border-t border-wp-border-light pt-6">
            <p className="font-medium text-wp-text">WandPress — WordPress admin-inspired React components</p>
            <p className="mt-1">
              Built with Radix UI · Tailwind CSS · TypeScript · Open source under{' '}
              <span className="text-wp-primary font-semibold">MIT License</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-[12px]">
              <a
                href="https://www.npmjs.com/package/wandpress"
                target="_blank"
                rel="noreferrer"
                className="text-wp-link hover:underline font-medium"
              >
                npm package ↗
              </a>
              <span aria-hidden="true" className="text-wp-border">·</span>
              <a
                href="https://github.com/jonbuster/wandpress"
                target="_blank"
                rel="noreferrer"
                className="text-wp-link hover:underline font-medium"
              >
                GitHub Repository ↗
              </a>
            </div>
          </footer>
        </div>
      </main>

      {/* Global Command Palette */}
      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
        <CommandInput placeholder="Search templates, components, or switch theme..." />
        <CommandList>
          <CommandEmpty>No matching results.</CommandEmpty>
          <CommandGroup heading="Templates & Overview">
            <CommandItem onSelect={() => navigateToSection('dashboard')}>
              <LayoutDashboard className="mr-2 h-4 w-4" />
              <span>Overview</span>
              <CommandShortcut>⌘D</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigateToSection('template-posts')}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Posts Table Template</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigateToSection('template-kanban')}>
              <Kanban className="mr-2 h-4 w-4" />
              <span>Kanban Board Template</span>
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigateToSection('template-settings')}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings Screen Template</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Components & Docs">
            {COMPONENT_NAV_ITEMS.map((item) => (
              <CommandItem key={item.id} onSelect={() => navigateToSection(item.id)}>
                <span className="mr-2 inline-flex text-wp-muted">{renderNavIcon(item.icon)}</span>
                <span>{item.label}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Admin Color Schemes">
            {WP_THEMES.map((preset) => (
              <CommandItem
                key={preset.id}
                onSelect={() => {
                  setTheme(preset.id)
                  setCommandOpen(false)
                }}
              >
                <span
                  className="mr-2 inline-block w-3 h-3 rounded-full border border-black/15"
                  style={{ backgroundColor: preset.swatches[2] }}
                />
                <span>Theme: {preset.label}</span>
                {theme === preset.id && <CommandShortcut>Active</CommandShortcut>}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  )
}
