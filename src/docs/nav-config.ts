export type WpThemeId = 'default' | 'modern' | 'light' | 'midnight' | 'coffee' | 'ocean'

export interface WpThemePreset {
  id: WpThemeId
  label: string
  description: string
  swatches: [string, string, string, string]
}

export const WP_THEMES: WpThemePreset[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Classic WordPress Admin Blue & Slate',
    swatches: ['#1d2327', '#2c3338', '#2271b1', '#72aee6'],
  },
  {
    id: 'modern',
    label: 'Modern',
    description: 'High-contrast Indigo & Charcoal',
    swatches: ['#1e1e1e', '#2f2f2f', '#3858e9', '#e0e7ff'],
  },
  {
    id: 'light',
    label: 'Light',
    description: 'Clean Light Chrome & Teal',
    swatches: ['#e5e5e5', '#f6f7f7', '#007694', '#d6f2f8'],
  },
  {
    id: 'midnight',
    label: 'Midnight',
    description: 'Deep Charcoal & Crimson',
    swatches: ['#26292c', '#363b3f', '#c8372d', '#fadad8'],
  },
  {
    id: 'coffee',
    label: 'Coffee',
    description: 'Warm Espresso & Sand',
    swatches: ['#46403c', '#59524c', '#74614f', '#ebe5df'],
  },
  {
    id: 'ocean',
    label: 'Ocean',
    description: 'Coastal Slate & Seafoam',
    swatches: ['#455a60', '#526a71', '#446e64', '#dceae6'],
  },
]

export const TOPBAR_LINKS = [
  { label: 'Overview', href: '#dashboard' },
  { label: 'Posts Template', href: '#template-posts' },
  { label: 'Kanban Template', href: '#template-kanban' },
  { label: 'Settings Template', href: '#template-settings' },
  { label: 'Components', href: '#components' },
  { label: 'Theming', href: '#theming' },
  { label: 'Installation', href: '#installation' },
  { label: 'llm.txt', href: '#llm-txt' },
]

export type NavItemIconKey =
  | 'templates'
  | 'posts'
  | 'kanban'
  | 'settings'
  | 'components'
  | 'card'
  | 'button'
  | 'badge'
  | 'avatar'
  | 'alert'
  | 'dialog'
  | 'sheet'
  | 'tabs'
  | 'dropdown'
  | 'toast'
  | 'switch'
  | 'checkbox'
  | 'spinner'
  | 'pagination'
  | 'tooltip'
  | 'popover'
  | 'select'
  | 'search'
  | 'breadcrumb'
  | 'progress'
  | 'empty'
  | 'accordion'
  | 'media'
  | 'command'
  | 'form'
  | 'table'
  | 'nav'
  | 'typography'
  | 'theming'
  | 'installation'
  | 'llm'

export interface SidebarNavEntry {
  id: string
  label: string
  icon: NavItemIconKey
  badge?: string
}

export const TEMPLATE_NAV_ITEMS: SidebarNavEntry[] = [
  { id: 'templates', label: 'Templates', icon: 'templates' },
  { id: 'template-posts', label: 'Posts Table', icon: 'posts' },
  { id: 'template-kanban', label: 'Kanban Board', icon: 'kanban' },
  { id: 'template-settings', label: 'Settings Screen', icon: 'settings' },
  { id: 'components', label: 'Components', icon: 'components' },
]

export const COMPONENT_NAV_ITEMS: SidebarNavEntry[] = [
  { id: 'card', label: 'Card', icon: 'card' },
  { id: 'button', label: 'Button', icon: 'button' },
  { id: 'badge', label: 'Badge', icon: 'badge', badge: '3' },
  { id: 'avatar', label: 'Avatar', icon: 'avatar' },
  { id: 'alert', label: 'Alert', icon: 'alert' },
  { id: 'dialog', label: 'Dialog', icon: 'dialog' },
  { id: 'sheet', label: 'Sheet / Drawer', icon: 'sheet' },
  { id: 'tabs', label: 'Tabs', icon: 'tabs' },
  { id: 'dropdown', label: 'Dropdown', icon: 'dropdown' },
  { id: 'toast', label: 'Toast', icon: 'toast' },
  { id: 'switch', label: 'Switch', icon: 'switch' },
  { id: 'checkbox', label: 'Checkbox / Radio', icon: 'checkbox' },
  { id: 'spinner', label: 'Spinner', icon: 'spinner' },
  { id: 'pagination', label: 'Pagination', icon: 'pagination' },
  { id: 'tooltip', label: 'Tooltip', icon: 'tooltip' },
  { id: 'popover', label: 'Popover', icon: 'popover' },
  { id: 'select', label: 'Select', icon: 'select' },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'breadcrumb', label: 'Breadcrumb', icon: 'breadcrumb' },
  { id: 'progress', label: 'Progress', icon: 'progress' },
  { id: 'empty-state', label: 'Empty State', icon: 'empty' },
  { id: 'accordion', label: 'Accordion', icon: 'accordion' },
  { id: 'media', label: 'Media Upload', icon: 'media' },
  { id: 'command', label: 'Command (⌘K)', icon: 'command' },
  { id: 'form', label: 'Form', icon: 'form' },
  { id: 'table', label: 'Table', icon: 'table' },
  { id: 'kanban', label: 'Kanban', icon: 'kanban', badge: 'New' },
  { id: 'nav', label: 'Nav', icon: 'nav' },
  { id: 'typography', label: 'Typography', icon: 'typography' },
  { id: 'theming', label: 'Theming', icon: 'theming' },
  { id: 'installation', label: 'Installation', icon: 'installation' },
  { id: 'llm-txt', label: 'llm.txt (AI)', icon: 'llm' },
]
