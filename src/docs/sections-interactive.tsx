import { useState } from 'react'
import {
  ChevronDown, Command as CommandIcon, Download, Edit, ExternalLink,
  Filter, FolderOpen, HelpCircle, MoreHorizontal, PanelRight, Plus, Trash2,
} from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion'
import { Badge } from '../components/ui/badge'
import {
  Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink,
  BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '../components/ui/breadcrumb'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Checkbox, CheckboxField } from '../components/ui/checkbox'
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger,
} from '../components/ui/dropdown-menu'
import { EmptyState } from '../components/ui/empty-state'
import { Input } from '../components/ui/input'
import {
  KanbanBoard, KanbanCard, KanbanCardFooter, KanbanCardHeader, KanbanCardMeta,
  KanbanCardTitle, KanbanColumn, KanbanColumnContent, KanbanColumnHeader, KanbanColumnSkeleton,
} from '../components/ui/kanban'
import { MediaUploader } from '../components/ui/media-uploader'
import { Pagination } from '../components/ui/pagination'
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover'
import { Progress } from '../components/ui/progress'
import { RadioField, RadioGroup } from '../components/ui/radio-group'
import { SearchInput } from '../components/ui/search-input'
import {
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel,
  SelectSeparator, SelectTrigger, SelectValue,
} from '../components/ui/select'
import {
  Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter,
  SheetHeader, SheetTitle, SheetTrigger,
} from '../components/ui/sheet'
import { Skeleton, Spinner } from '../components/ui/spinner'
import { SwitchField } from '../components/ui/switch'
import { Textarea } from '../components/ui/textarea'
import { useToast } from '../components/ui/toast-context'
import { Tooltip, TooltipContent, TooltipTrigger } from '../components/ui/tooltip'
import { CodeBlock, Demo, Divider, SectionHeading } from './doc-primitives'

function ToastDemo() {
  const { toast } = useToast()
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
      {(['success', 'warning', 'error', 'info'] as const).map((v) => (
        <Button
          key={v}
          variant="secondary"
          onClick={() =>
            toast({
              variant: v,
              title:
                v === 'success'
                  ? 'Settings saved.'
                  : v === 'warning'
                    ? 'Heads up!'
                    : v === 'error'
                      ? 'Error occurred.'
                      : 'Just so you know.',
              description:
                v === 'success'
                  ? 'Your changes have been applied.'
                  : v === 'warning'
                    ? 'This action may have side effects.'
                    : v === 'error'
                      ? 'Could not connect to the server.'
                      : 'A new update is available.',
            })
          }
        >
          {v.charAt(0).toUpperCase() + v.slice(1)} toast
        </Button>
      ))}
    </div>
  )
}

function PaginationDemo() {
  const [page, setPage] = useState(1)
  return (
    <Card className="mb-6">
      <CardContent className="py-5 space-y-4">
        <Pagination currentPage={page} totalPages={24} onPageChange={setPage} />
        <Pagination currentPage={3} totalPages={5} onPageChange={() => {}} />
      </CardContent>
    </Card>
  )
}

function KanbanPrimitivesDemo() {
  const [loading, setLoading] = useState(false)
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Composable Kanban Primitives</CardTitle>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setLoading((v) => !v)}
        >
          {loading ? 'Show Live Cards' : 'Preview Skeleton'}
        </Button>
      </CardHeader>
      <CardContent className="bg-wp-bg/60">
        {loading ? (
          <KanbanBoard>
            <KanbanColumnSkeleton accent="info" cards={2} />
            <KanbanColumnSkeleton accent="warning" cards={2} />
          </KanbanBoard>
        ) : (
          <KanbanBoard>
            <KanbanColumn accent="info" className="min-w-[220px]">
              <KanbanColumnHeader title="Drafting" count={2} wipLimit={4} accent="info" />
              <KanbanColumnContent>
                <KanbanCard>
                  <KanbanCardHeader>
                    <span className="font-mono text-[11px]">WP-101</span>
                  </KanbanCardHeader>
                  <KanbanCardTitle>Runtime CSS theme guide</KanbanCardTitle>
                  <KanbanCardMeta>
                    <Badge variant="default" className="px-1.5 py-0 text-[11px] font-normal">
                      Design
                    </Badge>
                  </KanbanCardMeta>
                  <KanbanCardFooter>
                    <span>Sep 14</span>
                    <span>KR</span>
                  </KanbanCardFooter>
                </KanbanCard>
                <KanbanCard tone="high">
                  <KanbanCardHeader>
                    <span className="font-mono text-[11px]">WP-103</span>
                    <span className="text-[11px] font-semibold text-wp-warning-text">High</span>
                  </KanbanCardHeader>
                  <KanbanCardTitle>WordPress 7.1 admin UI parity notes</KanbanCardTitle>
                </KanbanCard>
              </KanbanColumnContent>
            </KanbanColumn>

            <KanbanColumn accent="warning" className="min-w-[220px]">
              <KanbanColumnHeader title="In Review" count={3} wipLimit={3} accent="warning" />
              <KanbanColumnContent>
                <KanbanCard tone="urgent">
                  <KanbanCardHeader>
                    <span className="font-mono text-[11px]">WP-102</span>
                    <span className="text-[11px] font-semibold text-wp-danger-text">Urgent</span>
                  </KanbanCardHeader>
                  <KanbanCardTitle>Keyboard parity for responsive tables</KanbanCardTitle>
                  <KanbanCardMeta>
                    <Badge variant="default" className="px-1.5 py-0 text-[11px] font-normal">
                      Accessibility
                    </Badge>
                  </KanbanCardMeta>
                </KanbanCard>
              </KanbanColumnContent>
            </KanbanColumn>
          </KanbanBoard>
        )}
      </CardContent>
    </Card>
  )
}

export function InteractiveSections({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { toast } = useToast()
  const [showComments, setShowComments] = useState(true)
  const [showRevisions, setShowRevisions] = useState(false)
  const [showMeta, setShowMeta] = useState(false)

  return (
    <>
      <Divider />

      {/* ---- Dropdown Menu ---- */}
      <SectionHeading id="dropdown">Dropdown Menu</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Action menus and context menus powered by Radix UI DropdownMenu — supports sub-menus, checkboxes, radio groups, and keyboard navigation.
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">
                  Actions <ChevronDown size={14} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Post Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => toast({ title: 'Opening editor...' })}>
                  <Edit size={14} /> Edit
                  <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => toast({ title: 'Exporting post...' })}>
                  <Download size={14} /> Export
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => toast({ title: 'Opening live preview...' })}>
                  <ExternalLink size={14} /> View live
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  destructive
                  onSelect={() => toast({ variant: 'error', title: 'Moved to Trash.' })}
                >
                  <Trash2 size={14} /> Delete
                  <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Screen options">
                  <MoreHorizontal size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuCheckboxItem checked={showComments} onCheckedChange={setShowComments}>
                  Show comments
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={showRevisions} onCheckedChange={setShowRevisions}>
                  Show revisions
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={showMeta} onCheckedChange={setShowMeta}>
                  Show meta
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
        code={`import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuShortcut, Button
} from 'wandpress'

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="secondary">Actions <ChevronDown size={14} /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Post Actions</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
      <Edit size={14} /> Edit
      <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem destructive>
      <Trash2 size={14} /> Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
      />

      <Divider />

      {/* ---- Toast ---- */}
      <SectionHeading id="toast">Toast</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Temporary notifications that slide in from the bottom-right (full-width inset on mobile). Uses <code className="bg-wp-surface-alt px-1 rounded text-wp-text">useToast()</code> hook — wrap your app in <code className="bg-wp-surface-alt px-1 rounded text-wp-text">ToastContextProvider</code> once in <code className="bg-wp-surface-alt px-1 rounded text-wp-text">main.tsx</code>.
      </p>
      <ToastDemo />
      <CodeBlock
        code={`// main.tsx — wrap once
import { ToastContextProvider } from 'wandpress'

<ToastContextProvider>
  <App />
</ToastContextProvider>

// Any component — call the hook
import { useToast, Button } from 'wandpress'

function MyComponent() {
  const { toast } = useToast()

  return (
    <Button onClick={() => toast({
      variant: 'success',
      title: 'Settings saved.',
      description: 'Your changes have been applied.',
    })}>
      Save
    </Button>
  )
}`}
      />

      <Divider />

      {/* ---- Switch ---- */}
      <SectionHeading id="switch">Switch / Toggle</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Accessible toggle switches powered by Radix UI Switch. Use the bare <code className="bg-wp-surface-alt px-1 rounded text-wp-text">Switch</code> or the convenience <code className="bg-wp-surface-alt px-1 rounded text-wp-text">SwitchField</code> wrapper for labelled settings rows.
      </p>
      <Demo
        preview={
          <div className="w-full space-y-4">
            <SwitchField
              id="comments"
              label="Allow comments"
              description="Readers can leave comments on new posts."
              defaultChecked
            />
            <SwitchField
              id="pingbacks"
              label="Allow pingbacks & trackbacks"
              description="Notify linked sites when you publish a post."
            />
            <SwitchField
              id="maintenance"
              label="Maintenance mode"
              description="Show a coming-soon page to visitors."
              disabled
            />
          </div>
        }
        code={`import { Switch, SwitchField } from 'wandpress'

{/* Labelled setting row */}
<SwitchField
  id="comments"
  label="Allow comments"
  description="Readers can leave comments on new posts."
  defaultChecked
/>

{/* Bare switch */}
<Switch id="my-toggle" checked={value} onCheckedChange={setValue} />`}
      />

      <Divider />

      {/* ---- Spinner & Skeleton ---- */}
      <SectionHeading id="spinner">Spinner &amp; Skeleton</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Loading state primitives. <code className="bg-wp-surface-alt px-1 rounded text-wp-text">Spinner</code> for action feedback, <code className="bg-wp-surface-alt px-1 rounded text-wp-text">Skeleton</code> for content placeholders.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="mb-0">
          <CardHeader><CardTitle>Spinner</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap items-center gap-5">
            <div className="text-center space-y-1">
              <Spinner size="xs" />
              <p className="text-[12px] text-wp-muted">xs</p>
            </div>
            <div className="text-center space-y-1">
              <Spinner size="sm" />
              <p className="text-[12px] text-wp-muted">sm</p>
            </div>
            <div className="text-center space-y-1">
              <Spinner size="default" />
              <p className="text-[12px] text-wp-muted">default</p>
            </div>
            <div className="text-center space-y-1">
              <Spinner size="lg" />
              <p className="text-[12px] text-wp-muted">lg</p>
            </div>
            <div className="text-center space-y-1">
              <div className="w-10 h-10 bg-wp-dark rounded flex items-center justify-center">
                <Spinner size="default" color="white" />
              </div>
              <p className="text-[12px] text-wp-muted">white</p>
            </div>
            <div className="mt-2 w-full">
              <Button variant="primary" loading>
                Saving…
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="mb-0">
          <CardHeader><CardTitle>Skeleton</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Skeleton variant="circle" width="40px" height="40px" />
              <Skeleton variant="text" lines={2} className="flex-1" />
            </div>
            <Skeleton variant="rect" height="80px" />
            <Skeleton variant="text" lines={3} />
          </CardContent>
        </Card>
      </div>
      <CodeBlock
        code={`import { Spinner, Skeleton, Button } from 'wandpress'

{/* Spinner — sizes: xs | sm | default | lg | xl */}
<Spinner size="default" color="primary" />

{/* Button loading state */}
<Button loading>Saving…</Button>

{/* Skeleton — variants: text | rect | circle */}
<div className="flex items-center gap-3">
  <Skeleton variant="circle" width="40px" height="40px" />
  <Skeleton variant="text" lines={2} className="flex-1" />
</div>
<Skeleton variant="rect" height="120px" />`}
      />

      <Divider />

      {/* ---- Pagination ---- */}
      <SectionHeading id="pagination">Pagination</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Smart page navigation with ellipsis for large page counts and compact mobile controls. Fully keyboard accessible.
      </p>
      <PaginationDemo />
      <CodeBlock
        code={`import { Pagination } from 'wandpress'

function PostsTable() {
  const [page, setPage] = useState(1)

  return (
    <Pagination
      currentPage={page}
      totalPages={24}
      onPageChange={setPage}
      siblingCount={1}
    />
  )
}`}
      />

      <Divider />

      {/* ---- Tooltip ---- */}
      <SectionHeading id="tooltip">Tooltip</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Accessible hover and focus hints powered by Radix UI Tooltip — ideal for icon buttons, status badges, and abbreviations.
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent side="top">Edit site configurations</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Help">
                  <HelpCircle size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Read the documentation</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="success" className="cursor-help">Live</Badge>
              </TooltipTrigger>
              <TooltipContent side="bottom">Site is publicly reachable and healthy</TooltipContent>
            </Tooltip>
          </div>
        }
        code={`import { Tooltip, TooltipTrigger, TooltipContent, Button } from 'wandpress'

<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="secondary">Hover me</Button>
  </TooltipTrigger>
  <TooltipContent side="top">
    Edit site configurations
  </TooltipContent>
</Tooltip>`}
      />

      <Divider />

      {/* ---- Popover ---- */}
      <SectionHeading id="popover">Popover</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Floating panel overlays for rich contextual content, filter bars, and quick actions powered by Radix UI Popover.
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap gap-3">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="secondary">
                  <Filter size={14} /> Filter Posts
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="space-y-3">
                  <h4 className="font-semibold text-[13px] text-wp-text">Filter Options</h4>
                  <div>
                    <label htmlFor="pop-author" className="block text-[12px] font-medium text-wp-text mb-1">
                      Author
                    </label>
                    <Input id="pop-author" placeholder="Search author..." inputSize="sm" />
                  </div>
                  <div>
                    <label htmlFor="pop-status" className="block text-[12px] font-medium text-wp-text mb-1">
                      Status
                    </label>
                    <Select defaultValue="all">
                      <SelectTrigger id="pop-status" className="h-8 sm:h-7 text-[12px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All statuses</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="draft">Draft</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex justify-end gap-2 pt-2 border-t border-wp-border-light">
                    <Button variant="ghost" size="sm">Reset</Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => toast({ title: 'Filters applied.' })}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="About WandPress">
                  <HelpCircle size={16} />
                </Button>
              </PopoverTrigger>
              <PopoverContent side="bottom" className="w-64">
                <p className="text-[13px] font-semibold text-wp-text mb-1">About WandPress</p>
                <p className="text-[12px] text-wp-muted leading-relaxed">
                  An admin component system built with Radix primitives and faithful WordPress styles.
                </p>
              </PopoverContent>
            </Popover>
          </div>
        }
        code={`import { Popover, PopoverTrigger, PopoverContent, Button } from 'wandpress'

<Popover>
  <PopoverTrigger asChild>
    <Button variant="secondary"><Filter size={14} /> Filter</Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <h4 className="font-semibold text-[13px] mb-2">Filter Options</h4>
    {/* Form controls */}
  </PopoverContent>
</Popover>`}
      />

      <Divider />

      {/* ---- Select ---- */}
      <SectionHeading id="select">Select (Custom Dropdown)</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Accessible custom select dropdown replacement powered by Radix UI Select — with keyboard navigation, active checkmarks, and error state support.
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap gap-4 w-full">
            <div className="w-full sm:w-56">
              <label htmlFor="demo-sel-status" className="block text-[12px] font-medium text-wp-text mb-1">
                Post Status
              </label>
              <Select defaultValue="published">
                <SelectTrigger id="demo-sel-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Status</SelectLabel>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending">Pending Review</SelectItem>
                    <SelectSeparator />
                    <SelectItem value="trash">Trash</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="w-full sm:w-56">
              <label htmlFor="demo-sel-cat" className="block text-[12px] font-medium text-wp-text mb-1">
                Category
              </label>
              <Select defaultValue="plugins">
                <SelectTrigger id="demo-sel-cat">
                  <SelectValue placeholder="Choose category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="news">News &amp; Events</SelectItem>
                  <SelectItem value="plugins">Plugins</SelectItem>
                  <SelectItem value="themes">Themes</SelectItem>
                  <SelectItem value="core">Core Development</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        }
        code={`import {
  Select, SelectGroup, SelectValue, SelectTrigger,
  SelectContent, SelectLabel, SelectItem, SelectSeparator
} from 'wandpress'

<Select defaultValue="published">
  <SelectTrigger className="w-56">
    <SelectValue placeholder="Select status" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Status</SelectLabel>
      <SelectItem value="published">Published</SelectItem>
      <SelectItem value="draft">Draft</SelectItem>
      <SelectItem value="pending">Pending Review</SelectItem>
      <SelectSeparator />
      <SelectItem value="trash">Trash</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`}
      />

      <Divider />

      {/* ---- Search Input ---- */}
      <SectionHeading id="search">Search Input</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        WordPress admin search field with integrated search icon and an instant clear button (works both controlled and uncontrolled).
      </p>
      <Demo
        preview={
          <div className="w-full space-y-3">
            <div>
              <label htmlFor="demo-search-default" className="block text-[12px] font-medium text-wp-text mb-1">
                Default Search
              </label>
              <SearchInput id="demo-search-default" placeholder="Search posts, pages, plugins..." />
            </div>
            <div>
              <label htmlFor="demo-search-sm" className="block text-[12px] font-medium text-wp-text mb-1">
                Small (Table Filter Bar)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <SearchInput id="demo-search-sm" inputSize="sm" placeholder="Filter items..." defaultValue="WordPress" />
                <Button variant="secondary" size="sm">Search</Button>
              </div>
            </div>
          </div>
        }
        code={`import { SearchInput } from 'wandpress'

{/* Default */}
<SearchInput placeholder="Search posts..." />

{/* Compact for table toolbars */}
<SearchInput
  inputSize="sm"
  placeholder="Filter items..."
  onClear={() => console.log('Cleared')}
/>`}
      />

      <Divider />

      {/* ---- Breadcrumb ---- */}
      <SectionHeading id="breadcrumb">Breadcrumb</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Hierarchical path navigation styled for WordPress admin pages. Supports <code className="bg-wp-surface-alt px-1 rounded text-wp-text">asChild</code> for router links.
      </p>
      <Demo
        preview={
          <div className="w-full space-y-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#dashboard">Dashboard</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#template-posts">Posts</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Edit Post #102</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#template-settings">Settings</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Permalinks</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        }
        code={`import {
  Breadcrumb, BreadcrumbList, BreadcrumbItem,
  BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator
} from 'wandpress'

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/posts">Posts</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Edit Post</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`}
      />

      <Divider />

      {/* ---- Progress ---- */}
      <SectionHeading id="progress">Progress</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Horizontal progress bar for scores, quotas, and file uploads powered by Radix UI Progress.
      </p>
      <Card className="mb-6">
        <CardContent className="space-y-4 py-5">
          <div>
            <div className="flex justify-between text-[12px] font-medium text-wp-text mb-1">
              <span>Site Health Score</span>
              <span className="text-wp-success-text font-bold tabular-nums">85% (Good)</span>
            </div>
            <Progress value={85} variant="success" aria-label="Site Health Score" />
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-medium text-wp-text mb-1">
              <span>Media Storage Quota</span>
              <span className="text-wp-muted tabular-nums">45% used of 10 GB</span>
            </div>
            <Progress value={45} variant="default" aria-label="Media Storage Quota" />
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-medium text-wp-text mb-1">
              <span>Database Optimization Warning</span>
              <span className="text-wp-warning-text font-bold tabular-nums">72%</span>
            </div>
            <Progress value={72} variant="warning" aria-label="Database Optimization" />
          </div>

          <div>
            <div className="flex justify-between text-[12px] font-medium text-wp-text mb-1">
              <span>PHP Memory Critical</span>
              <span className="text-wp-danger-text font-bold tabular-nums">94%</span>
            </div>
            <Progress value={94} variant="danger" aria-label="PHP Memory Usage" />
          </div>
        </CardContent>
      </Card>
      <CodeBlock
        code={`import { Progress } from 'wandpress'

{/* Variants: default | success | warning | danger */}
<Progress value={85} variant="success" />
<Progress value={45} variant="default" />
<Progress value={72} variant="warning" />
<Progress value={94} variant="danger" />`}
      />

      <Divider />

      {/* ---- Empty State ---- */}
      <SectionHeading id="empty-state">Empty State</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Helpful placeholder cards when lists, search results, or tables have no content to display.
      </p>
      <Demo
        preview={
          <div className="w-full">
            <EmptyState
              icon={<FolderOpen size={24} />}
              title="No media files found"
              description="Upload your first image, video, or audio file to start populating your media library."
              action={
                <Button variant="primary" size="sm" onClick={() => toast({ title: 'Select files to upload.' })}>
                  <Plus size={14} /> Upload Media
                </Button>
              }
            />
          </div>
        }
        code={`import { EmptyState, Button } from 'wandpress'
import { FolderOpen, Plus } from 'lucide-react'

<EmptyState
  icon={<FolderOpen size={24} />}
  title="No media files found"
  description="Upload your first image, video, or audio file to start populating your media library."
  action={
    <Button variant="primary" size="sm">
      <Plus size={14} /> Upload Media
    </Button>
  }
/>`}
      />

      <Divider />

      {/* ---- Sheet / Drawer ---- */}
      <SectionHeading id="sheet">Sheet / Slide-over Drawer</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Slide-in modal panels from the right, left, top, or bottom powered by Radix UI — scrollable on short mobile screens with safe-area padding.
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="secondary">
                  <PanelRight size={14} /> Open Right Drawer
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Quick Edit Post</SheetTitle>
                  <SheetDescription>
                    Make quick changes to post metadata without opening the full editor.
                  </SheetDescription>
                </SheetHeader>
                <div className="space-y-4 py-2 text-[13px]">
                  <div>
                    <label htmlFor="sheet-title" className="block text-[12px] font-medium text-wp-text mb-1">
                      Post Title
                    </label>
                    <Input id="sheet-title" defaultValue="Hello world!" />
                  </div>
                  <div>
                    <label htmlFor="sheet-slug" className="block text-[12px] font-medium text-wp-text mb-1">
                      Slug
                    </label>
                    <Input id="sheet-slug" defaultValue="hello-world" />
                  </div>
                  <div>
                    <label htmlFor="sheet-cat" className="block text-[12px] font-medium text-wp-text mb-1">
                      Categories
                    </label>
                    <Select defaultValue="news">
                      <SelectTrigger id="sheet-cat">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="news">News &amp; Events</SelectItem>
                        <SelectItem value="updates">Updates</SelectItem>
                        <SelectItem value="tutorials">Tutorials</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="sheet-excerpt" className="block text-[12px] font-medium text-wp-text mb-1">
                      Excerpt
                    </label>
                    <Textarea id="sheet-excerpt" rows={3} defaultValue="Welcome to WordPress. This is your first post..." />
                  </div>
                </div>
                <SheetFooter>
                  <SheetClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button
                      variant="primary"
                      onClick={() => toast({ variant: 'success', title: 'Post updated.' })}
                    >
                      Update Post
                    </Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost">Left Drawer (Menu)</Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Admin Navigation</SheetTitle>
                  <SheetDescription>Quick navigation for mobile viewports.</SheetDescription>
                </SheetHeader>
                <div className="space-y-1 py-2 text-[13px]">
                  <SheetClose asChild>
                    <a href="#dashboard" className="block p-2.5 rounded hover:bg-wp-surface-alt font-medium text-wp-text">Dashboard</a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a href="#template-posts" className="block p-2.5 rounded hover:bg-wp-surface-alt font-medium text-wp-text">Posts</a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a href="#media" className="block p-2.5 rounded hover:bg-wp-surface-alt font-medium text-wp-text">Media</a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a href="#template-settings" className="block p-2.5 rounded hover:bg-wp-surface-alt font-medium text-wp-text">Settings</a>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        }
        code={`import {
  Sheet, SheetTrigger, SheetClose, SheetContent,
  SheetHeader, SheetTitle, SheetDescription, SheetFooter, Button
} from 'wandpress'

<Sheet>
  <SheetTrigger asChild>
    <Button variant="secondary">Quick Edit</Button>
  </SheetTrigger>
  <SheetContent side="right"> {/* side: right | left | top | bottom */}
    <SheetHeader>
      <SheetTitle>Quick Edit Post</SheetTitle>
      <SheetDescription>Edit post metadata quickly.</SheetDescription>
    </SheetHeader>
    {/* Drawer form body */}
    <SheetFooter>
      <SheetClose asChild>
        <Button variant="primary">Save Changes</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`}
      />

      <Divider />

      {/* ---- Checkbox & Radio Group ---- */}
      <SectionHeading id="checkbox">Checkbox &amp; Radio Group</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Accessible custom checkboxes and radio buttons powered by Radix UI. Styled to match WordPress settings panels.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="mb-0">
          <CardHeader>
            <CardTitle>Checkboxes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CheckboxField
              id="chk-avatars"
              label="Show Avatars"
              description="Display avatar images next to user comments."
              defaultChecked
            />
            <CheckboxField
              id="chk-moderation"
              label="Comment author must fill out name and email"
              defaultChecked
            />
            <CheckboxField
              id="chk-login"
              label="Users must be registered and logged in to comment"
              description="Reduces spam but requires visitor accounts."
            />
            <CheckboxField
              id="chk-disabled"
              label="Close comments on articles older than 14 days"
              disabled
            />
            <div className="flex items-center gap-2 pt-2 border-t border-wp-border-light">
              <Checkbox id="chk-bare" defaultChecked />
              <label htmlFor="chk-bare" className="text-[12px] text-wp-muted cursor-pointer">
                Standalone bare Checkbox
              </label>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-0">
          <CardHeader>
            <CardTitle>Radio Group</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup defaultValue="standard" className="space-y-3">
              <RadioField
                id="r-standard"
                value="standard"
                label="Standard Post"
                description="Default blog post format with full title and content."
              />
              <RadioField
                id="r-aside"
                value="aside"
                label="Aside / Status"
                description="Short update without a dedicated title."
              />
              <RadioField
                id="r-gallery"
                value="gallery"
                label="Gallery"
                description="Displays an image grid or carousel at the top."
              />
              <RadioField
                id="r-link"
                value="link"
                label="External Link"
                description="Links directly to an offsite source URL."
              />
            </RadioGroup>
          </CardContent>
        </Card>
      </div>
      <CodeBlock
        code={`import { CheckboxField, RadioGroup, RadioField } from 'wandpress'

<CheckboxField
  id="avatars"
  label="Show Avatars"
  description="Display avatar images next to user comments."
  defaultChecked
/>

<RadioGroup defaultValue="standard">
  <RadioField
    id="standard"
    value="standard"
    label="Standard Post"
    description="Default blog post format."
  />
  <RadioField
    id="aside"
    value="aside"
    label="Aside"
    description="Short status update."
  />
</RadioGroup>`}
      />

      <Divider />

      {/* ---- Accordion (Standalone) ---- */}
      <SectionHeading id="accordion">Accordion (Standalone)</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Collapsible multi-item accordion component powered by Radix UI. Distinct from widget cards — designed for FAQs, nested settings, or collapsible help tabs.
      </p>
      <Card className="mb-6">
        <CardContent className="py-2">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How do I install WandPress?</AccordionTrigger>
              <AccordionContent>
                Install via npm with <code className="bg-wp-surface-alt px-1 rounded text-wp-text">npm install wandpress</code> and import <code className="bg-wp-surface-alt px-1 rounded text-wp-text">wandpress/wandpress.css</code>, or copy component files directly from <code className="bg-wp-surface-alt px-1 rounded text-wp-text">src/components/ui/</code>.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>Can I customize the WordPress color palette at runtime?</AccordionTrigger>
              <AccordionContent>
                Yes! All tokens are backed by CSS custom properties (<code className="bg-wp-surface-alt px-1 rounded text-wp-text">--wp-*</code>) and 6 built-in WordPress Admin Color Schemes via <code className="bg-wp-surface-alt px-1 rounded text-wp-text">data-wp-theme</code>.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Is it compatible with Next.js and Vite?</AccordionTrigger>
              <AccordionContent>
                WandPress works out of the box with Vite, Next.js (App Router and Pages Router), Remix, Astro, or any React 18/19 framework.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
      <CodeBlock
        code={`import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent
} from 'wandpress'

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>How do I install WandPress?</AccordionTrigger>
    <AccordionContent>
      Install via npm or copy components directly into your project.
    </AccordionContent>
  </AccordionItem>
</Accordion>`}
      />

      <Divider />

      {/* ---- Media Uploader ---- */}
      <SectionHeading id="media">Media Uploader / Dropzone</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        WordPress-style drag-and-drop file upload area with size-limit validation, multi-file selection, and optional <code className="bg-wp-surface-alt px-1 rounded text-wp-text">initialFiles</code>.
      </p>
      <Card className="mb-6">
        <CardContent className="py-5">
          <MediaUploader
            maxSizeMB={128}
            initialFiles={[
              { id: '1', name: 'hero-banner-2026.jpg', size: '1.2 MB', type: 'image/jpeg' },
              { id: '2', name: 'annual-report.pdf', size: '4.8 MB', type: 'application/pdf' },
            ]}
          />
        </CardContent>
      </Card>
      <CodeBlock
        code={`import { MediaUploader } from 'wandpress'

{/* Starts empty by default; pass initialFiles if pre-populating */}
<MediaUploader
  maxSizeMB={128}
  accept="image/*,video/*,.pdf"
  onFilesSelected={(files) => console.log('Selected files:', files)}
/>`}
      />

      <Divider />

      {/* ---- Kanban ---- */}
      <SectionHeading id="kanban">Kanban Board</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Meta-box-inspired Kanban primitives (<code className="bg-wp-surface-alt px-1 rounded text-wp-text">KanbanBoard</code>, <code className="bg-wp-surface-alt px-1 rounded text-wp-text">KanbanColumn</code>, <code className="bg-wp-surface-alt px-1 rounded text-wp-text">KanbanCard</code>, <code className="bg-wp-surface-alt px-1 rounded text-wp-text">KanbanDropPlaceholder</code>, <code className="bg-wp-surface-alt px-1 rounded text-wp-text">KanbanColumnSkeleton</code>) wired to WandPress runtime theme tokens with WIP limit states and compact density support. See the full interactive <a href="#template-kanban" className="text-wp-link hover:underline">Editorial Kanban Board template</a> above.
      </p>
      <KanbanPrimitivesDemo />
      <CodeBlock
        code={`import {
  KanbanBoard, KanbanColumn, KanbanColumnHeader,
  KanbanColumnContent, KanbanCard, KanbanCardHeader,
  KanbanCardTitle, KanbanCardFooter
} from 'wandpress'

<KanbanBoard density="comfortable">
  <KanbanColumn accent="info">
    <KanbanColumnHeader title="Drafting" count={2} wipLimit={4} accent="info" />
    <KanbanColumnContent>
      <KanbanCard tone="high">
        <KanbanCardHeader>
          <span className="font-mono text-[11px]">WP-101</span>
        </KanbanCardHeader>
        <KanbanCardTitle>Runtime CSS theme guide</KanbanCardTitle>
        <KanbanCardFooter>
          <span>Sep 14</span>
          <span>KR</span>
        </KanbanCardFooter>
      </KanbanCard>
    </KanbanColumnContent>
  </KanbanColumn>
</KanbanBoard>`}
      />

      <Divider />

      {/* ---- Command Palette ---- */}
      <SectionHeading id="command">Command Palette (⌘K)</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Instant search and keyboard-first action menu powered by <code className="bg-wp-surface-alt px-1 rounded text-wp-text">cmdk</code>. Press <kbd className="bg-wp-surface-alt border border-wp-border text-wp-text font-mono text-[11px] px-1.5 py-0.5 rounded shadow-sm">⌘K</kbd> (or <kbd className="bg-wp-surface-alt border border-wp-border text-wp-text font-mono text-[11px] px-1.5 py-0.5 rounded shadow-sm">Ctrl+K</kbd>) anywhere on this page to trigger it live.
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={onOpenCommand}>
              <CommandIcon size={14} /> Open Command Palette
            </Button>
            <span className="text-[12px] text-wp-muted">
              or press <kbd className="bg-wp-surface border border-wp-border px-1.5 py-0.5 rounded font-mono text-[11px] shadow-sm">⌘ K</kbd>
            </span>
          </div>
        }
        code={`import {
  CommandDialog, CommandInput, CommandList,
  CommandEmpty, CommandGroup, CommandItem, CommandShortcut
} from 'wandpress'

<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Pages">
      <CommandItem onSelect={() => navigate('/posts')}>
        Posts
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</CommandDialog>`}
      />
    </>
  )
}
