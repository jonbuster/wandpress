import * as React from 'react'
import {
  AlertCircle,
  ArrowDown,
  ArrowRightLeft,
  ArrowUp,
  Calendar,
  CheckSquare,
  GripVertical,
  MessageSquare,
  MoreHorizontal,
  PanelLeftClose,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react'
import { Avatar } from '../components/ui/avatar'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { CardControl } from '../components/ui/card'
import { Checkbox, CheckboxField } from '../components/ui/checkbox'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu'
import { EmptyState } from '../components/ui/empty-state'
import { Input } from '../components/ui/input'
import {
  KanbanBoard,
  KanbanCard,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardMeta,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnFooter,
  KanbanColumnHeader,
  KanbanDropPlaceholder,
  KanbanEmptyColumn,
  type KanbanAccent,
  type KanbanCardTone,
  type KanbanDensity,
} from '../components/ui/kanban'
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover'
import { Progress } from '../components/ui/progress'
import { SearchInput } from '../components/ui/search-input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '../components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Textarea } from '../components/ui/textarea'
import { useToast } from '../components/ui/toast-context'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../components/ui/tooltip'
import { cn } from '../lib/utils'

type ColumnId = 'backlog' | 'drafting' | 'review' | 'published'
type Priority = 'urgent' | 'high' | 'normal' | 'low'
type QuickView = 'all' | 'mine' | 'priority' | 'overdue'

interface Subtask {
  id: string
  text: string
  done: boolean
}

interface KanbanItem {
  id: string
  title: string
  columnId: ColumnId
  priority: Priority
  assignee: string
  categories: string[]
  dueDate: string
  overdue?: boolean
  comments: number
  description: string
  subtasks: Subtask[]
}

interface ColumnConfig {
  id: ColumnId
  title: string
  accent: KanbanAccent
  wipLimit?: number
}

interface BoardOptions {
  showId: boolean
  showCategories: boolean
  showChecklist: boolean
  showDueDate: boolean
  showAssignee: boolean
  density: KanbanDensity
}

const COLUMNS: ColumnConfig[] = [
  { id: 'backlog', title: 'Backlog', accent: 'default' },
  { id: 'drafting', title: 'Drafting', accent: 'info', wipLimit: 4 },
  { id: 'review', title: 'In Review', accent: 'warning', wipLimit: 3 },
  { id: 'published', title: 'Published', accent: 'success' },
]

const ASSIGNEES = [
  { id: 'kaninrice', name: 'kaninrice (You)', initials: 'KR' },
  { id: 'editor', name: 'editor', initials: 'ED' },
  { id: 'maya', name: 'maya', initials: 'MR' },
  { id: 'admin', name: 'admin', initials: 'AD' },
] as const

const CATEGORIES = ['Design', 'Development', 'Accessibility', 'UX', 'Release'] as const

const PRIORITY_RANK: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  normal: 2,
  low: 3,
}

const PRIORITY_LABEL: Record<Priority, string> = {
  urgent: 'Urgent',
  high: 'High',
  normal: 'Normal',
  low: 'Low',
}

const INITIAL_ITEMS: KanbanItem[] = [
  {
    id: 'WP-104',
    title: 'Block editor inspector focus order audit',
    columnId: 'backlog',
    priority: 'high',
    assignee: 'kaninrice',
    categories: ['Accessibility'],
    dueDate: 'Sep 21',
    comments: 3,
    description:
      'Audit keyboard tabbing sequence when switching between Post and Block tabs inside the right inspector drawer.',
    subtasks: [
      { id: 's-1', text: 'Verify Skip-to-Inspector landmark', done: false },
      { id: 's-2', text: 'Check focus return on drawer close', done: false },
    ],
  },
  {
    id: 'WP-105',
    title: 'Media uploader multi-file validation copy',
    columnId: 'backlog',
    priority: 'normal',
    assignee: 'maya',
    categories: ['UX'],
    dueDate: 'Sep 24',
    comments: 1,
    description:
      'Refine error messaging when users drop mixed unsupported file types alongside valid PNG or PDF assets.',
    subtasks: [
      { id: 's-3', text: 'Draft concise error summary', done: false },
      { id: 's-4', text: 'Review against WordPress tone guide', done: false },
    ],
  },
  {
    id: 'WP-106',
    title: 'Migrate legacy shortcode reference snippets',
    columnId: 'backlog',
    priority: 'low',
    assignee: 'admin',
    categories: ['Development'],
    dueDate: 'Sep 29',
    comments: 0,
    description:
      'Update older theme integration docs to showcase block bindings and modern React patterns.',
    subtasks: [],
  },
  {
    id: 'WP-101',
    title: 'Runtime CSS theme switching guide',
    columnId: 'drafting',
    priority: 'normal',
    assignee: 'kaninrice',
    categories: ['Design', 'Development'],
    dueDate: 'Sep 14',
    comments: 4,
    description:
      'Document how data-wp-theme overrides RGB channel tokens across Default, Modern, Light, Midnight, Coffee, and Ocean presets.',
    subtasks: [
      { id: 's-5', text: 'Add CSS variable reference table', done: true },
      { id: 's-6', text: 'Verify contrast tokens in Midnight', done: true },
      { id: 's-7', text: 'Add Next.js App Router snippet', done: false },
    ],
  },
  {
    id: 'WP-103',
    title: 'WordPress 7.1 admin UI parity notes',
    columnId: 'drafting',
    priority: 'high',
    assignee: 'editor',
    categories: ['Release'],
    dueDate: 'Sep 18',
    comments: 2,
    description:
      'Summarize visual refinements and spacing alignments between core wp-admin screens and WandPress templates.',
    subtasks: [
      { id: 's-8', text: 'Compare Posts screen header spacing', done: true },
      { id: 's-9', text: 'Capture side-by-side screenshots', done: false },
      { id: 's-10', text: 'Publish changelog draft', done: false },
    ],
  },
  {
    id: 'WP-107',
    title: 'Sidebar badge alignment across 6 color schemes',
    columnId: 'drafting',
    priority: 'normal',
    assignee: 'maya',
    categories: ['Design'],
    dueDate: 'Sep 15',
    comments: 2,
    description:
      'Ensure active sidebar items and count pills preserve WCAG AA legibility under Light and Coffee themes.',
    subtasks: [
      { id: 's-11', text: 'Test Light theme chrome contrast', done: true },
      { id: 's-12', text: 'Check Coffee sidebar active state', done: true },
    ],
  },
  {
    id: 'WP-102',
    title: 'Keyboard parity for responsive data tables',
    columnId: 'review',
    priority: 'urgent',
    assignee: 'kaninrice',
    categories: ['Accessibility', 'UX'],
    dueDate: 'Sep 06',
    overdue: true,
    comments: 6,
    description:
      'Ensure mobile row disclosure toggles and inline Quick-Edit fields announce state transitions cleanly to screen readers.',
    subtasks: [
      { id: 's-13', text: 'Add aria-expanded to row toggles', done: true },
      { id: 's-14', text: 'Test VoiceOver on iOS Safari', done: true },
      { id: 's-15', text: 'Verify Escape cancels Quick-Edit', done: true },
      { id: 's-16', text: 'Final sign-off from UX lead', done: false },
    ],
  },
  {
    id: 'WP-108',
    title: 'Command palette shortcut cheat sheet',
    columnId: 'review',
    priority: 'normal',
    assignee: 'editor',
    categories: ['UX', 'Development'],
    dueDate: 'Sep 16',
    comments: 5,
    description:
      'Review cmdk search groupings and keyboard shortcut hints for templates, components, and theme presets.',
    subtasks: [
      { id: 's-17', text: 'Verify ⌘K and Ctrl+K bindings', done: true },
      { id: 's-18', text: 'Check empty state copy', done: true },
      { id: 's-19', text: 'Proofread shortcut labels', done: false },
    ],
  },
  {
    id: 'WP-109',
    title: 'Getting Started with WandPress Design System',
    columnId: 'published',
    priority: 'normal',
    assignee: 'kaninrice',
    categories: ['Design', 'Release'],
    dueDate: 'Sep 08',
    comments: 8,
    description:
      'Introductory walkthrough covering installation, Tailwind token configuration, and starter templates.',
    subtasks: [
      { id: 's-20', text: 'Publish npm installation snippet', done: true },
      { id: 's-21', text: 'Verify llm.txt cross-links', done: true },
      { id: 's-22', text: 'Tag v1.1 release notes', done: true },
    ],
  },
  {
    id: 'WP-110',
    title: 'Accessible modal & drawer focus-trap checklist',
    columnId: 'published',
    priority: 'normal',
    assignee: 'admin',
    categories: ['Accessibility'],
    dueDate: 'Sep 04',
    comments: 4,
    description:
      'Reference checklist for Radix Dialog and Sheet focus management, backdrop contrast, and reduced motion.',
    subtasks: [
      { id: 's-23', text: 'Confirm Esc key dismissal', done: true },
      { id: 's-24', text: 'Verify mobile safe-area padding', done: true },
    ],
  },
]

function getAssigneeInfo(id: string) {
  return ASSIGNEES.find((a) => a.id === id) ?? { id, name: id, initials: id.slice(0, 2).toUpperCase() }
}

function getCardTone(priority: Priority): KanbanCardTone {
  if (priority === 'urgent') return 'urgent'
  if (priority === 'high') return 'high'
  return 'default'
}

function PriorityIndicator({ priority }: { priority: Priority }) {
  if (priority === 'urgent') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-wp-danger-text">
        <AlertCircle size={12} aria-hidden="true" />
        <span>Urgent</span>
      </span>
    )
  }
  if (priority === 'high') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-wp-warning-text">
        <ArrowUp size={12} aria-hidden="true" />
        <span>High</span>
      </span>
    )
  }
  if (priority === 'low') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px] text-wp-muted">
        <ArrowDown size={11} aria-hidden="true" />
        <span>Low</span>
      </span>
    )
  }
  return null
}

export function KanbanBoardTemplate() {
  const { toast } = useToast()
  const [items, setItems] = React.useState<KanbanItem[]>(INITIAL_ITEMS)
  const [nextNumber, setNextNumber] = React.useState(111)

  const [quickView, setQuickView] = React.useState<QuickView>('all')
  const [searchQuery, setSearchQuery] = React.useState('')
  const [assigneeFilter, setAssigneeFilter] = React.useState('all')
  const [categoryFilter, setCategoryFilter] = React.useState('all')
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false)
  const [mobileColumnTab, setMobileColumnTab] = React.useState<ColumnId>('backlog')

  const [collapsedColumns, setCollapsedColumns] = React.useState<Record<ColumnId, boolean>>({
    backlog: false,
    drafting: false,
    review: false,
    published: false,
  })

  const [options, setOptions] = React.useState<BoardOptions>({
    showId: true,
    showCategories: true,
    showChecklist: true,
    showDueDate: true,
    showAssignee: true,
    density: 'comfortable',
  })

  const [quickAddColumn, setQuickAddColumn] = React.useState<ColumnId | null>(null)
  const [quickAddTitle, setQuickAddTitle] = React.useState('')

  const [createOpen, setCreateOpen] = React.useState(false)
  const [newTitle, setNewTitle] = React.useState('')
  const [newColumn, setNewColumn] = React.useState<ColumnId>('backlog')
  const [newPriority, setNewPriority] = React.useState<Priority>('normal')
  const [newAssignee, setNewAssignee] = React.useState('kaninrice')
  const [newCategory, setNewCategory] = React.useState<string>('Design')
  const [newDueDate, setNewDueDate] = React.useState('Sep 28')

  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const [newSubtaskText, setNewSubtaskText] = React.useState('')

  const [draggedId, setDraggedId] = React.useState<string | null>(null)
  const [dropTarget, setDropTarget] = React.useState<{
    columnId: ColumnId
    index: number
  } | null>(null)
  const [announcement, setAnnouncement] = React.useState('')

  const selectedItem = React.useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId]
  )

  const counts = React.useMemo(
    () => ({
      all: items.length,
      mine: items.filter((i) => i.assignee === 'kaninrice').length,
      priority: items.filter((i) => i.priority === 'urgent' || i.priority === 'high').length,
      overdue: items.filter((i) => i.overdue).length,
    }),
    [items]
  )

  const filteredItems = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return items.filter((item) => {
      if (quickView === 'mine' && item.assignee !== 'kaninrice') return false
      if (quickView === 'priority' && item.priority !== 'urgent' && item.priority !== 'high') {
        return false
      }
      if (quickView === 'overdue' && !item.overdue) return false
      if (assigneeFilter !== 'all' && item.assignee !== assigneeFilter) return false
      if (categoryFilter !== 'all' && !item.categories.includes(categoryFilter)) return false
      if (q) {
        const matches =
          item.title.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q) ||
          item.assignee.toLowerCase().includes(q) ||
          item.categories.some((c) => c.toLowerCase().includes(q))
        if (!matches) return false
      }
      return true
    })
  }, [items, quickView, assigneeFilter, categoryFilter, searchQuery])

  const hasActiveFilters =
    quickView !== 'all' ||
    assigneeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    searchQuery.trim().length > 0

  const resetFilters = () => {
    setQuickView('all')
    setAssigneeFilter('all')
    setCategoryFilter('all')
    setSearchQuery('')
  }

  const getColumnItems = React.useCallback(
    (colId: ColumnId) => filteredItems.filter((item) => item.columnId === colId),
    [filteredItems]
  )

  const moveItemTo = React.useCallback(
    (itemId: string, targetColumnId: ColumnId, targetVisibleIndex?: number) => {
      const targetColumnTitle =
        COLUMNS.find((c) => c.id === targetColumnId)?.title ?? targetColumnId
      let movedTitle = ''
      let columnChanged = false

      setItems((prev) => {
        const currentIndex = prev.findIndex((i) => i.id === itemId)
        if (currentIndex === -1) return prev
        const movingItem = prev[currentIndex]
        movedTitle = movingItem.title
        columnChanged = movingItem.columnId !== targetColumnId

        const remaining = prev.filter((i) => i.id !== itemId)
        const updatedItem: KanbanItem = { ...movingItem, columnId: targetColumnId }

        if (typeof targetVisibleIndex !== 'number') {
          return [...remaining, updatedItem]
        }

        const visibleTargetIds = filteredItems
          .filter((i) => i.columnId === targetColumnId && i.id !== itemId)
          .map((i) => i.id)

        if (visibleTargetIds.length === 0) {
          return [...remaining, updatedItem]
        }

        const clampedIdx = Math.max(0, Math.min(targetVisibleIndex, visibleTargetIds.length))
        if (clampedIdx >= visibleTargetIds.length) {
          const lastTargetId = visibleTargetIds[visibleTargetIds.length - 1]
          const insertAfter = remaining.findIndex((i) => i.id === lastTargetId)
          const copy = [...remaining]
          copy.splice(insertAfter === -1 ? copy.length : insertAfter + 1, 0, updatedItem)
          return copy
        }

        const anchorId = visibleTargetIds[clampedIdx]
        const insertBefore = remaining.findIndex((i) => i.id === anchorId)
        const copy = [...remaining]
        copy.splice(insertBefore === -1 ? copy.length : insertBefore, 0, updatedItem)
        return copy
      })

      if (movedTitle) {
        setAnnouncement(
          columnChanged
            ? `Moved "${movedTitle}" to ${targetColumnTitle}.`
            : `Reordered "${movedTitle}" in ${targetColumnTitle}.`
        )
      }
      setDraggedId(null)
      setDropTarget(null)
    },
    [filteredItems]
  )

  const nudgeItem = (item: KanbanItem, direction: 'up' | 'down') => {
    const colItems = getColumnItems(item.columnId)
    const idx = colItems.findIndex((i) => i.id === item.id)
    if (idx === -1) return
    const nextIdx = direction === 'up' ? idx - 1 : idx + 1
    if (nextIdx < 0 || nextIdx >= colItems.length) return
    const targetVisualIdx = direction === 'up' ? nextIdx : nextIdx + 1
    moveItemTo(item.id, item.columnId, targetVisualIdx)
  }

  const sortColumnByPriority = (colId: ColumnId) => {
    const colTitle = COLUMNS.find((c) => c.id === colId)?.title ?? colId
    setItems((prev) => {
      const colSubset = prev
        .filter((i) => i.columnId === colId)
        .sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority])
      let cursor = 0
      return prev.map((item) => {
        if (item.columnId !== colId) return item
        const next = colSubset[cursor]
        cursor += 1
        return next
      })
    })
    setAnnouncement(`Sorted ${colTitle} by priority.`)
  }

  const handleQuickAdd = (colId: ColumnId) => {
    const title = quickAddTitle.trim()
    if (!title) return
    const newId = `WP-${nextNumber}`
    setNextNumber((n) => n + 1)
    const created: KanbanItem = {
      id: newId,
      title,
      columnId: colId,
      priority: 'normal',
      assignee: 'kaninrice',
      categories: ['UX'],
      dueDate: 'Sep 30',
      comments: 0,
      description: '',
      subtasks: [],
    }
    setItems((prev) => [...prev, created])
    setQuickAddTitle('')
    setQuickAddColumn(null)
    setAnnouncement(`Added "${title}" to ${COLUMNS.find((c) => c.id === colId)?.title ?? colId}.`)
  }

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    const newId = `WP-${nextNumber}`
    setNextNumber((n) => n + 1)
    const created: KanbanItem = {
      id: newId,
      title,
      columnId: newColumn,
      priority: newPriority,
      assignee: newAssignee,
      categories: newCategory ? [newCategory] : [],
      dueDate: newDueDate.trim() || 'Sep 30',
      comments: 0,
      description: '',
      subtasks: [],
    }
    setItems((prev) => [...prev, created])
    setMobileColumnTab(newColumn)
    setNewTitle('')
    setNewPriority('normal')
    setCreateOpen(false)
    toast({
      variant: 'success',
      title: `Created ${newId}`,
      description: `"${created.title}" added to ${COLUMNS.find((c) => c.id === newColumn)?.title}.`,
    })
  }

  const trashItem = (item: KanbanItem) => {
    const removedIndex = items.findIndex((i) => i.id === item.id)
    setItems((prev) => prev.filter((i) => i.id !== item.id))
    if (selectedId === item.id) setSelectedId(null)
    setAnnouncement(`Moved "${item.title}" to Trash.`)
    toast({
      variant: 'default',
      title: `${item.id} moved to Trash.`,
      description: item.title,
      action: {
        label: 'Undo',
        onClick: () => {
          setItems((prev) => {
            if (prev.some((i) => i.id === item.id)) return prev
            const copy = [...prev]
            copy.splice(Math.min(Math.max(0, removedIndex), copy.length), 0, item)
            return copy
          })
        },
      },
    })
  }

  const updateSelectedItem = (patch: Partial<KanbanItem>) => {
    if (!selectedItem) return
    setItems((prev) =>
      prev.map((item) => (item.id === selectedItem.id ? { ...item, ...patch } : item))
    )
  }

  const toggleSubtask = (subtaskId: string) => {
    if (!selectedItem) return
    updateSelectedItem({
      subtasks: selectedItem.subtasks.map((st) =>
        st.id === subtaskId ? { ...st, done: !st.done } : st
      ),
    })
  }

  const addSubtask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedItem) return
    const text = newSubtaskText.trim()
    if (!text) return
    updateSelectedItem({
      subtasks: [
        ...selectedItem.subtasks,
        { id: `s-${Date.now()}`, text, done: false },
      ],
    })
    setNewSubtaskText('')
  }

  const toggleCategoryOnSelected = (category: string) => {
    if (!selectedItem) return
    const exists = selectedItem.categories.includes(category)
    updateSelectedItem({
      categories: exists
        ? selectedItem.categories.filter((c) => c !== category)
        : [...selectedItem.categories, category],
    })
  }

  const renderCard = (item: KanbanItem, colId: ColumnId, cardIdx: number, colLen: number) => {
    const assignee = getAssigneeInfo(item.assignee)
    const totalTasks = item.subtasks.length
    const doneTasks = item.subtasks.filter((s) => s.done).length
    const progressPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0
    const showFooter =
      options.showDueDate || item.comments > 0 || options.showAssignee

    return (
      <KanbanCard
        key={item.id}
        tone={getCardTone(item.priority)}
        isDragging={draggedId === item.id}
        draggable
        onDragStart={(e) => {
          e.dataTransfer.effectAllowed = 'move'
          e.dataTransfer.setData('text/plain', item.id)
          setDraggedId(item.id)
        }}
        onDragOver={(e) => {
          e.preventDefault()
          e.stopPropagation()
          const rect = e.currentTarget.getBoundingClientRect()
          const isBelow = e.clientY > rect.top + rect.height / 2
          const nextIndex = cardIdx + (isBelow ? 1 : 0)
          if (
            dropTarget?.columnId !== colId ||
            dropTarget.index !== nextIndex
          ) {
            setDropTarget({ columnId: colId, index: nextIndex })
          }
        }}
        onDrop={(e) => {
          e.preventDefault()
          e.stopPropagation()
          const activeId = draggedId || e.dataTransfer.getData('text/plain')
          if (!activeId) return
          const rect = e.currentTarget.getBoundingClientRect()
          const isBelow = e.clientY > rect.top + rect.height / 2
          moveItemTo(activeId, colId, cardIdx + (isBelow ? 1 : 0))
        }}
        onDragEnd={() => {
          setDraggedId(null)
          setDropTarget(null)
        }}
      >
        <KanbanCardHeader>
          <div className="flex items-center gap-1.5 min-w-0">
            <GripVertical
              size={12}
              aria-hidden="true"
              className="text-wp-muted/60 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity shrink-0 cursor-grab active:cursor-grabbing"
            />
            {options.showId && (
              <span className="font-mono text-[11px] text-wp-muted">{item.id}</span>
            )}
            <PriorityIndicator priority={item.priority} />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <CardControl
                className="w-6 h-6 sm:w-6 sm:h-6 -mr-1 -my-1"
                aria-label={`Actions for ${item.id} ${item.title}`}
              >
                <MoreHorizontal size={14} />
              </CardControl>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onSelect={() => setSelectedId(item.id)}>
                <Pencil size={13} />
                <span>Edit Details</span>
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <ArrowRightLeft size={13} />
                  <span>Move to</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-40">
                  {COLUMNS.filter((c) => c.id !== item.columnId).map((targetCol) => (
                    <DropdownMenuItem
                      key={targetCol.id}
                      onSelect={() => moveItemTo(item.id, targetCol.id)}
                    >
                      {targetCol.title}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem
                disabled={cardIdx === 0}
                onSelect={() => nudgeItem(item, 'up')}
              >
                <ArrowUp size={13} />
                <span>Move Up</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={cardIdx >= colLen - 1}
                onSelect={() => nudgeItem(item, 'down')}
              >
                <ArrowDown size={13} />
                <span>Move Down</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem destructive onSelect={() => trashItem(item)}>
                <Trash2 size={13} />
                <span>Move to Trash</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </KanbanCardHeader>

        <button
          type="button"
          onClick={() => setSelectedId(item.id)}
          className="block w-full text-left bg-transparent border-none p-0 cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
        >
          <KanbanCardTitle className="group-hover:text-wp-link transition-colors">
            {item.title}
          </KanbanCardTitle>
        </button>

        {options.showCategories && item.categories.length > 0 && (
          <KanbanCardMeta>
            {item.categories.slice(0, 2).map((category) => (
              <Badge
                key={category}
                variant="default"
                className="px-1.5 py-0 text-[11px] font-normal"
              >
                {category}
              </Badge>
            ))}
          </KanbanCardMeta>
        )}

        {options.showChecklist && totalTasks > 0 && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] text-wp-muted tabular-nums">
              <span className="inline-flex items-center gap-1">
                <CheckSquare size={11} aria-hidden="true" />
                <span>Checklist</span>
              </span>
              <span>
                {doneTasks}/{totalTasks}
              </span>
            </div>
            <Progress
              value={progressPct}
              variant={doneTasks === totalTasks ? 'success' : 'default'}
              className="h-1"
              aria-label={`${doneTasks} of ${totalTasks} subtasks complete`}
            />
          </div>
        )}

        {showFooter && (
          <KanbanCardFooter>
            <div className="flex items-center gap-2.5 min-w-0">
              {options.showDueDate && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 whitespace-nowrap',
                    item.overdue && 'text-wp-danger-text font-medium'
                  )}
                >
                  <Calendar size={11} aria-hidden="true" />
                  <span>{item.dueDate}</span>
                </span>
              )}
              {item.comments > 0 && (
                <span className="inline-flex items-center gap-1">
                  <MessageSquare size={11} aria-hidden="true" />
                  <span>{item.comments}</span>
                </span>
              )}
            </div>

            {options.showAssignee && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="shrink-0">
                    <Avatar
                      size="xs"
                      fallback={assignee.initials}
                      alt={assignee.name}
                    />
                  </div>
                </TooltipTrigger>
                <TooltipContent>{assignee.name}</TooltipContent>
              </Tooltip>
            )}
          </KanbanCardFooter>
        )}
      </KanbanCard>
    )
  }

  const renderColumnBody = (col: ColumnConfig, isMobile = false) => {
    const colItems = getColumnItems(col.id)
    const isDropCol = dropTarget?.columnId === col.id && draggedId !== null
    const draggedIdxInCol = colItems.findIndex((i) => i.id === draggedId)
    const showPlaceholderAt = (slotIdx: number) => {
      if (!isDropCol || dropTarget?.index !== slotIdx) return false
      if (draggedIdxInCol !== -1 && (slotIdx === draggedIdxInCol || slotIdx === draggedIdxInCol + 1)) {
        return false
      }
      return true
    }

    return (
      <KanbanColumn
        key={col.id}
        accent={col.accent}
        isOver={isDropCol}
        collapsed={!isMobile && collapsedColumns[col.id]}
        collapsedTitle={col.title}
        collapsedCount={colItems.length}
        onExpand={() =>
          setCollapsedColumns((prev) => ({ ...prev, [col.id]: false }))
        }
        className={isMobile ? 'w-full min-w-0' : undefined}
        onDragOver={(e) => {
          e.preventDefault()
          if (draggedId && dropTarget?.columnId !== col.id) {
            setDropTarget({ columnId: col.id, index: colItems.length })
          }
        }}
        onDrop={(e) => {
          e.preventDefault()
          const activeId = draggedId || e.dataTransfer.getData('text/plain')
          if (!activeId) return
          const targetIdx =
            dropTarget?.columnId === col.id ? dropTarget.index : colItems.length
          moveItemTo(activeId, col.id, targetIdx)
        }}
      >
        <KanbanColumnHeader
          title={col.title}
          count={colItems.length}
          wipLimit={col.wipLimit}
          accent={col.accent}
          actions={
            <>
              {!isMobile && (
                <CardControl
                  className="w-6 h-6 sm:w-6 sm:h-6"
                  onClick={() =>
                    setCollapsedColumns((prev) => ({ ...prev, [col.id]: true }))
                  }
                  aria-label={`Collapse ${col.title} column`}
                  title={`Collapse ${col.title}`}
                >
                  <PanelLeftClose size={13} />
                </CardControl>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <CardControl
                    className="w-6 h-6 sm:w-6 sm:h-6"
                    aria-label={`${col.title} column options`}
                  >
                    <MoreHorizontal size={14} />
                  </CardControl>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuLabel>{col.title}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={() => {
                      setQuickAddColumn(col.id)
                      setQuickAddTitle('')
                    }}
                  >
                    <Plus size={13} />
                    <span>Add item</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => sortColumnByPriority(col.id)}>
                    Sort by priority
                  </DropdownMenuItem>
                  {!isMobile && (
                    <DropdownMenuItem
                      onSelect={() =>
                        setCollapsedColumns((prev) => ({ ...prev, [col.id]: true }))
                      }
                    >
                      Collapse column
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          }
        />

        <KanbanColumnContent
          onDragOver={(e) => {
            e.preventDefault()
            if (draggedId) {
              setDropTarget((prev) =>
                prev?.columnId === col.id && prev.index === colItems.length
                  ? prev
                  : { columnId: col.id, index: colItems.length }
              )
            }
          }}
        >
          {colItems.length === 0 && !isDropCol ? (
            <KanbanEmptyColumn
              message={`No items in ${col.title}`}
              action={
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setQuickAddColumn(col.id)
                    setQuickAddTitle('')
                  }}
                >
                  <Plus size={13} /> Add item
                </Button>
              }
            />
          ) : (
            <>
              {colItems.map((item, idx) => (
                <React.Fragment key={item.id}>
                  {showPlaceholderAt(idx) && <KanbanDropPlaceholder />}
                  {renderCard(item, col.id, idx, colItems.length)}
                </React.Fragment>
              ))}
              {showPlaceholderAt(colItems.length) && <KanbanDropPlaceholder />}
            </>
          )}
        </KanbanColumnContent>

        <KanbanColumnFooter>
          {quickAddColumn === col.id ? (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleQuickAdd(col.id)
              }}
              className="bg-wp-surface border border-wp-border rounded p-2 space-y-2 shadow-sm"
            >
              <Input
                inputSize="sm"
                autoFocus
                placeholder="Enter item title..."
                value={quickAddTitle}
                onChange={(e) => setQuickAddTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setQuickAddColumn(null)
                    setQuickAddTitle('')
                  }
                }}
              />
              <div className="flex items-center gap-1.5">
                <Button type="submit" variant="primary" size="sm">
                  Add
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setQuickAddColumn(null)
                    setQuickAddTitle('')
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuickAddColumn(col.id)
                setQuickAddTitle('')
              }}
              className="w-full inline-flex items-center gap-1.5 px-2 py-1.5 rounded text-[12px] font-medium text-wp-muted hover:text-wp-text hover:bg-wp-surface border border-transparent hover:border-wp-border-light transition-colors cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
            >
              <Plus size={13} />
              <span>Add item</span>
            </button>
          )}
        </KanbanColumnFooter>
      </KanbanColumn>
    )
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="bg-wp-surface border border-wp-border rounded shadow-sm p-3.5 sm:p-5 space-y-4">
        <div className="sr-only" role="status" aria-live="polite">
          {announcement}
        </div>

        {/* Title & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-wp-border-light">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-[20px] font-bold text-wp-text">Editorial Board</h3>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="gap-1 font-semibold"
              onClick={() => setCreateOpen(true)}
            >
              <Plus size={14} /> Add Item
            </Button>
          </div>
          <SearchInput
            inputSize="sm"
            placeholder="Search board items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery('')}
            className="w-full sm:w-64"
          />
        </div>

        {/* Quick View Tabs (WordPress Pipe Style) */}
        <div className="flex flex-wrap items-center text-[13px] text-wp-muted gap-x-2 gap-y-1 select-none">
          {(
            [
              { key: 'all', label: 'All', count: counts.all },
              { key: 'mine', label: 'My Items', count: counts.mine },
              { key: 'priority', label: 'High Priority', count: counts.priority },
              { key: 'overdue', label: 'Overdue', count: counts.overdue },
            ] as const
          ).map((tab, idx) => (
            <React.Fragment key={tab.key}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-wp-border">
                  |
                </span>
              )}
              <button
                type="button"
                onClick={() => setQuickView(tab.key)}
                className={cn(
                  'hover:underline cursor-pointer bg-transparent border-none p-0 text-[13px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary',
                  quickView === tab.key ? 'text-wp-text font-semibold' : 'text-wp-link'
                )}
              >
                {tab.label}{' '}
                <span className="text-wp-muted tabular-nums">({tab.count})</span>
              </button>
            </React.Fragment>
          ))}
        </div>

        {/* Filters & Screen-Options Bar */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-40">
                  <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
                    <SelectTrigger className="h-7 text-[12px]" aria-label="Filter by assignee">
                      <SelectValue placeholder="All Assignees" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Assignees</SelectItem>
                      {ASSIGNEES.map((person) => (
                        <SelectItem key={person.id} value={person.id}>
                          {person.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-40">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="h-7 text-[12px]" aria-label="Filter by category">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {hasActiveFilters && (
                  <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
                    <RotateCcw size={12} /> Reset
                  </Button>
                )}
              </div>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="sm:hidden"
                aria-expanded={mobileFiltersOpen}
                onClick={() => setMobileFiltersOpen((o) => !o)}
              >
                <SlidersHorizontal size={13} />
                <span>Filters</span>
              </Button>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button type="button" variant="ghost" size="sm">
                  <SlidersHorizontal size={13} />
                  <span>Board Options</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-64 space-y-3">
                <div className="border-b border-wp-border-light pb-2">
                  <p className="text-[13px] font-semibold text-wp-text">Screen Options</p>
                  <p className="text-[11px] text-wp-muted">
                    Choose visible card metadata and board density.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <CheckboxField
                    id="opt-id"
                    label="Show Item ID"
                    checked={options.showId}
                    onCheckedChange={(checked) =>
                      setOptions((prev) => ({ ...prev, showId: Boolean(checked) }))
                    }
                  />
                  <CheckboxField
                    id="opt-categories"
                    label="Show Categories"
                    checked={options.showCategories}
                    onCheckedChange={(checked) =>
                      setOptions((prev) => ({ ...prev, showCategories: Boolean(checked) }))
                    }
                  />
                  <CheckboxField
                    id="opt-checklist"
                    label="Show Checklist Progress"
                    checked={options.showChecklist}
                    onCheckedChange={(checked) =>
                      setOptions((prev) => ({ ...prev, showChecklist: Boolean(checked) }))
                    }
                  />
                  <CheckboxField
                    id="opt-due"
                    label="Show Due Date"
                    checked={options.showDueDate}
                    onCheckedChange={(checked) =>
                      setOptions((prev) => ({ ...prev, showDueDate: Boolean(checked) }))
                    }
                  />
                  <CheckboxField
                    id="opt-assignee"
                    label="Show Assignee Avatar"
                    checked={options.showAssignee}
                    onCheckedChange={(checked) =>
                      setOptions((prev) => ({ ...prev, showAssignee: Boolean(checked) }))
                    }
                  />
                  <div className="pt-2 border-t border-wp-border-light">
                    <CheckboxField
                      id="opt-compact"
                      label="Compact Card Density"
                      checked={options.density === 'compact'}
                      onCheckedChange={(checked) =>
                        setOptions((prev) => ({
                          ...prev,
                          density: checked ? 'compact' : 'comfortable',
                        }))
                      }
                    />
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {mobileFiltersOpen && (
            <div className="grid grid-cols-1 gap-2 p-2.5 rounded border border-wp-border-light bg-wp-surface-alt sm:hidden">
              <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
                <SelectTrigger className="h-8 text-[12px]" aria-label="Filter by assignee">
                  <SelectValue placeholder="All Assignees" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Assignees</SelectItem>
                  {ASSIGNEES.map((person) => (
                    <SelectItem key={person.id} value={person.id}>
                      {person.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="h-8 text-[12px]" aria-label="Filter by category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {hasActiveFilters && (
                <Button type="button" variant="secondary" size="sm" onClick={resetFilters}>
                  Reset Filters
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Filtered Empty Banner or Board */}
        {filteredItems.length === 0 ? (
          <EmptyState
            title="No matching board items"
            description="No editorial cards matched your active filters or search query."
            action={
              <Button type="button" variant="secondary" size="sm" onClick={resetFilters}>
                Reset Filters
              </Button>
            }
          />
        ) : (
          <>
            {/* Desktop / Tablet Board */}
            <div className="hidden sm:block">
              <KanbanBoard density={options.density}>
                {COLUMNS.map((col) => renderColumnBody(col, false))}
              </KanbanBoard>
            </div>

            {/* Mobile Tabbed Columns */}
            <div className="sm:hidden">
              <Tabs
                value={mobileColumnTab}
                onValueChange={(val) => setMobileColumnTab(val as ColumnId)}
              >
                <TabsList className="mb-3">
                  {COLUMNS.map((col) => (
                    <TabsTrigger
                      key={col.id}
                      value={col.id}
                      className="gap-1 px-2 py-2 text-[11.5px]"
                    >
                      <span>{col.title}</span>
                      <span className="text-[11px] text-wp-muted tabular-nums">
                        ({getColumnItems(col.id).length})
                      </span>
                    </TabsTrigger>
                  ))}
                </TabsList>
                {COLUMNS.map((col) => (
                  <TabsContent key={col.id} value={col.id} className="p-0 bg-transparent">
                    {renderColumnBody(col, true)}
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </>
        )}

        {/* Create Item Dialog */}
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogContent size="default">
            <DialogHeader>
              <DialogTitle>Add Board Item</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateSubmit}>
              <DialogBody className="space-y-4">
                <DialogDescription>
                  Create a new editorial task and assign it to a workflow column.
                </DialogDescription>
                <div className="space-y-1.5">
                  <label htmlFor="kanban-new-title" className="block text-[13px] font-medium text-wp-text">
                    Title
                  </label>
                  <Input
                    id="kanban-new-title"
                    placeholder="e.g., Audit Focus Rings in Light Theme"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="kanban-new-col" className="block text-[13px] font-medium text-wp-text">
                      Column
                    </label>
                    <Select
                      value={newColumn}
                      onValueChange={(val) => setNewColumn(val as ColumnId)}
                    >
                      <SelectTrigger id="kanban-new-col">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {COLUMNS.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="kanban-new-priority" className="block text-[13px] font-medium text-wp-text">
                      Priority
                    </label>
                    <Select
                      value={newPriority}
                      onValueChange={(val) => setNewPriority(val as Priority)}
                    >
                      <SelectTrigger id="kanban-new-priority">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {(['urgent', 'high', 'normal', 'low'] as const).map((p) => (
                          <SelectItem key={p} value={p}>
                            {PRIORITY_LABEL[p]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="kanban-new-assignee" className="block text-[13px] font-medium text-wp-text">
                      Assignee
                    </label>
                    <Select value={newAssignee} onValueChange={setNewAssignee}>
                      <SelectTrigger id="kanban-new-assignee">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ASSIGNEES.map((a) => (
                          <SelectItem key={a.id} value={a.id}>
                            {a.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="kanban-new-category" className="block text-[13px] font-medium text-wp-text">
                      Category
                    </label>
                    <Select value={newCategory} onValueChange={setNewCategory}>
                      <SelectTrigger id="kanban-new-category">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="kanban-new-due" className="block text-[13px] font-medium text-wp-text">
                    Due Date
                  </label>
                  <Input
                    id="kanban-new-due"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    placeholder="Sep 28"
                  />
                </div>
              </DialogBody>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setCreateOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Add Item
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Gutenberg-Style Right Inspector Sheet */}
        <Sheet
          open={Boolean(selectedItem)}
          onOpenChange={(open) => {
            if (!open) setSelectedId(null)
          }}
        >
          <SheetContent side="right" className="sm:max-w-md">
            {selectedItem && (
              <>
                <SheetHeader>
                  <div className="flex items-center gap-2">
                    <Badge variant="neutral" className="font-mono text-[11px]">
                      {selectedItem.id}
                    </Badge>
                    <PriorityIndicator priority={selectedItem.priority} />
                  </div>
                  <SheetTitle className="pt-1">Edit Board Item</SheetTitle>
                  <SheetDescription>
                    Changes save automatically to the editorial board.
                  </SheetDescription>
                </SheetHeader>

                <div className="space-y-4 py-1 flex-1">
                  <div className="space-y-1.5">
                    <label htmlFor="sheet-title" className="block text-[12px] font-semibold text-wp-text">
                      Title
                    </label>
                    <Input
                      id="sheet-title"
                      value={selectedItem.title}
                      onChange={(e) => updateSelectedItem({ title: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label htmlFor="sheet-col" className="block text-[12px] font-semibold text-wp-text">
                        Status Column
                      </label>
                      <Select
                        value={selectedItem.columnId}
                        onValueChange={(val) =>
                          updateSelectedItem({ columnId: val as ColumnId })
                        }
                      >
                        <SelectTrigger id="sheet-col">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {COLUMNS.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sheet-priority" className="block text-[12px] font-semibold text-wp-text">
                        Priority
                      </label>
                      <Select
                        value={selectedItem.priority}
                        onValueChange={(val) =>
                          updateSelectedItem({ priority: val as Priority })
                        }
                      >
                        <SelectTrigger id="sheet-priority">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {(['urgent', 'high', 'normal', 'low'] as const).map((p) => (
                            <SelectItem key={p} value={p}>
                              {PRIORITY_LABEL[p]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sheet-assignee" className="block text-[12px] font-semibold text-wp-text">
                        Assignee
                      </label>
                      <Select
                        value={selectedItem.assignee}
                        onValueChange={(val) => updateSelectedItem({ assignee: val })}
                      >
                        <SelectTrigger id="sheet-assignee">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ASSIGNEES.map((a) => (
                            <SelectItem key={a.id} value={a.id}>
                              {a.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sheet-due" className="block text-[12px] font-semibold text-wp-text">
                        Due Date
                      </label>
                      <Input
                        id="sheet-due"
                        value={selectedItem.dueDate}
                        onChange={(e) => updateSelectedItem({ dueDate: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-[12px] font-semibold text-wp-text">
                      Categories
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((category) => {
                        const active = selectedItem.categories.includes(category)
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() => toggleCategoryOnSelected(category)}
                            aria-pressed={active}
                            className={cn(
                              'px-2 py-0.5 rounded-full text-[12px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary',
                              active
                                ? 'bg-wp-primary text-white border-wp-primary'
                                : 'bg-wp-surface-alt text-wp-text border-wp-border hover:bg-wp-bg'
                            )}
                          >
                            {category}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="sheet-desc" className="block text-[12px] font-semibold text-wp-text">
                      Editorial Notes
                    </label>
                    <Textarea
                      id="sheet-desc"
                      value={selectedItem.description}
                      onChange={(e) => updateSelectedItem({ description: e.target.value })}
                      placeholder="Add context, acceptance notes, or review links..."
                    />
                  </div>

                  <div className="space-y-2 pt-2 border-t border-wp-border-light">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-semibold text-wp-text">Subtasks</span>
                      <span className="text-wp-muted tabular-nums">
                        {selectedItem.subtasks.filter((s) => s.done).length}/
                        {selectedItem.subtasks.length}
                      </span>
                    </div>
                    {selectedItem.subtasks.length > 0 && (
                      <Progress
                        value={Math.round(
                          (selectedItem.subtasks.filter((s) => s.done).length /
                            selectedItem.subtasks.length) *
                            100
                        )}
                        variant={
                          selectedItem.subtasks.every((s) => s.done) ? 'success' : 'default'
                        }
                        className="h-1.5"
                      />
                    )}
                    <div className="space-y-2">
                      {selectedItem.subtasks.map((st) => (
                        <div key={st.id} className="flex items-start gap-2">
                          <Checkbox
                            id={st.id}
                            checked={st.done}
                            onCheckedChange={() => toggleSubtask(st.id)}
                            className="mt-0.5"
                          />
                          <label
                            htmlFor={st.id}
                            className={cn(
                              'text-[13px] cursor-pointer leading-snug',
                              st.done ? 'line-through text-wp-muted' : 'text-wp-text'
                            )}
                          >
                            {st.text}
                          </label>
                        </div>
                      ))}
                    </div>
                    <form onSubmit={addSubtask} className="flex items-center gap-2 pt-1">
                      <Input
                        inputSize="sm"
                        placeholder="Add a subtask..."
                        value={newSubtaskText}
                        onChange={(e) => setNewSubtaskText(e.target.value)}
                      />
                      <Button type="submit" variant="secondary" size="sm">
                        Add
                      </Button>
                    </form>
                  </div>
                </div>

                <SheetFooter className="sm:justify-between">
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => trashItem(selectedItem)}
                  >
                    <Trash2 size={13} /> Move to Trash
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedId(null)}
                  >
                    Done
                  </Button>
                </SheetFooter>
              </>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </TooltipProvider>
  )
}
