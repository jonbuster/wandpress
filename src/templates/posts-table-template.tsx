import * as React from 'react'
import { Plus, MessageSquare, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Checkbox } from '../components/ui/checkbox'
import { SearchInput } from '../components/ui/search-input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../components/ui/select'
import { TableWrapper, Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/table'
import { Pagination } from '../components/ui/pagination'
import { Input } from '../components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogBody } from '../components/ui/dialog'
import { useToast } from '../components/ui/toast-context'
import { cn } from '../lib/utils'

interface Post {
  id: string
  title: string
  slug: string
  author: string
  categories: string[]
  tags: string[]
  comments: number
  date: string
  monthKey: string
  status: 'published' | 'draft' | 'trash'
}

const PAGE_SIZE = 5

const initialPosts: Post[] = [
  {
    id: '1',
    title: 'Hello world!',
    slug: 'hello-world',
    author: 'admin',
    categories: ['Uncategorized'],
    tags: ['welcome', 'wordpress'],
    comments: 3,
    date: '2026/09/05 at 2:26 am',
    monthKey: '2026-09',
    status: 'published',
  },
  {
    id: '2',
    title: 'Getting Started with WandPress Design System',
    slug: 'getting-started-wandpress',
    author: 'kaninrice',
    categories: ['Design', 'Development'],
    tags: ['react', 'tailwind', 'radix'],
    comments: 8,
    date: '2026/09/08 at 10:15 am',
    monthKey: '2026-09',
    status: 'published',
  },
  {
    id: '3',
    title: 'Best Practices for Accessible Admin Interfaces',
    slug: 'accessible-admin-ui',
    author: 'kaninrice',
    categories: ['Accessibility', 'UX'],
    tags: ['a11y', 'radix', 'aria'],
    comments: 0,
    date: '2026/09/09 at 1:40 pm',
    monthKey: '2026-09',
    status: 'draft',
  },
  {
    id: '4',
    title: 'Deep Dive: State Management in Modern Admin Panels',
    slug: 'state-management-admin',
    author: 'editor',
    categories: ['Development'],
    tags: ['react', 'typescript'],
    comments: 12,
    date: '2026/08/29 at 4:20 pm',
    monthKey: '2026-08',
    status: 'published',
  },
  {
    id: '5',
    title: 'Deprecated Features in WordPress 7.1',
    slug: 'deprecated-features-wp',
    author: 'admin',
    categories: ['News & Updates'],
    tags: ['core', 'release'],
    comments: 1,
    date: '2026/08/14 at 9:00 am',
    monthKey: '2026-08',
    status: 'trash',
  },
  {
    id: '6',
    title: 'Building Responsive Data Tables for Touch Devices',
    slug: 'responsive-data-tables',
    author: 'kaninrice',
    categories: ['Design', 'UX'],
    tags: ['mobile', 'tables', 'css'],
    comments: 5,
    date: '2026/08/03 at 11:05 am',
    monthKey: '2026-08',
    status: 'published',
  },
  {
    id: '7',
    title: 'Runtime Color Schemes with CSS Custom Properties',
    slug: 'runtime-color-schemes',
    author: 'editor',
    categories: ['Design', 'Development'],
    tags: ['theming', 'css-vars'],
    comments: 4,
    date: '2026/07/22 at 3:50 pm',
    monthKey: '2026-07',
    status: 'published',
  },
  {
    id: '8',
    title: 'Keyboard Shortcuts & Command Palette Patterns',
    slug: 'command-palette-patterns',
    author: 'kaninrice',
    categories: ['Accessibility', 'Development'],
    tags: ['cmdk', 'keyboard'],
    comments: 2,
    date: '2026/07/11 at 8:30 am',
    monthKey: '2026-07',
    status: 'draft',
  },
]

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'untitled-post'
  )
}

export function PostsTableTemplate() {
  const { toast } = useToast()
  const [posts, setPosts] = React.useState<Post[]>(initialPosts)
  const [selectedIds, setSelectedIds] = React.useState<string[]>([])
  const [expandedIds, setExpandedIds] = React.useState<string[]>([])
  const [currentFilter, setCurrentFilter] = React.useState<'all' | 'published' | 'draft' | 'trash'>('all')
  const [searchQuery, setSearchQuery] = React.useState('')

  const [pendingDate, setPendingDate] = React.useState('all')
  const [pendingCategory, setPendingCategory] = React.useState('all')
  const [appliedDate, setAppliedDate] = React.useState('all')
  const [appliedCategory, setAppliedCategory] = React.useState('all')
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false)

  const [bulkAction, setBulkAction] = React.useState<'bulk' | 'trash' | 'restore' | 'delete'>('bulk')
  const [editingPostId, setEditingPostId] = React.useState<string | null>(null)
  const [editForm, setEditForm] = React.useState<{
    title: string
    slug: string
    status: Post['status']
  }>({
    title: '',
    slug: '',
    status: 'published',
  })

  const [createOpen, setCreateOpen] = React.useState(false)
  const [newPostTitle, setNewPostTitle] = React.useState('')
  const [newPostCategory, setNewPostCategory] = React.useState('Development')
  const [newPostStatus, setNewPostStatus] = React.useState<'published' | 'draft'>('draft')
  const [viewingPost, setViewingPost] = React.useState<Post | null>(null)

  const [page, setPage] = React.useState(1)

  const filteredPosts = React.useMemo(() => {
    return posts.filter((post) => {
      if (currentFilter !== 'all' && post.status !== currentFilter) return false
      if (appliedDate !== 'all' && post.monthKey !== appliedDate) return false
      if (
        appliedCategory !== 'all' &&
        !post.categories.some((c) => c.toLowerCase() === appliedCategory.toLowerCase())
      ) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          post.title.toLowerCase().includes(q) ||
          post.author.toLowerCase().includes(q) ||
          post.categories.some((c) => c.toLowerCase().includes(q))
        )
      }
      return true
    })
  }, [posts, currentFilter, appliedDate, appliedCategory, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paginatedPosts = filteredPosts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const allPageSelected =
    paginatedPosts.length > 0 && paginatedPosts.every((p) => selectedIds.includes(p.id))

  const handleSelectAll = (checked: boolean) => {
    const pageIds = paginatedPosts.map((p) => p.id)
    if (checked) {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])))
    } else {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)))
    }
  }

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleExpandRow = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const startQuickEdit = (post: Post) => {
    setEditingPostId(post.id)
    setEditForm({
      title: post.title,
      slug: post.slug,
      status: post.status,
    })
  }

  const saveQuickEdit = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              title: editForm.title.trim() || p.title,
              slug: editForm.slug.trim() || p.slug,
              status: editForm.status,
            }
          : p
      )
    )
    setEditingPostId(null)
    toast({
      variant: 'success',
      title: 'Post updated.',
      description: 'Quick edit changes have been saved.',
    })
  }

  const moveToTrash = (post: Post) => {
    const previousStatus = post.status
    setPosts((prev) =>
      prev.map((p) => (p.id === post.id ? { ...p, status: 'trash' as const } : p))
    )
    setSelectedIds((prev) => prev.filter((id) => id !== post.id))
    toast({
      variant: 'default',
      title: '1 post moved to the Trash.',
      action: {
        label: 'Undo',
        onClick: () => {
          setPosts((prev) =>
            prev.map((p) => (p.id === post.id ? { ...p, status: previousStatus } : p))
          )
        },
      },
    })
  }

  const applyBulkAction = () => {
    if (bulkAction === 'bulk') {
      toast({
        variant: 'info',
        title: 'Select a bulk action',
        description: 'Choose an action from the dropdown before clicking Apply.',
      })
      return
    }
    if (selectedIds.length === 0) {
      toast({
        variant: 'warning',
        title: 'No posts selected',
        description: 'Select one or more posts using the checkboxes first.',
      })
      return
    }

    const targets = posts.filter((p) => selectedIds.includes(p.id))
    if (targets.length === 0) return

    if (bulkAction === 'trash') {
      const prevStatuses = new Map(targets.map((p) => [p.id, p.status]))
      setPosts((prev) =>
        prev.map((p) => (prevStatuses.has(p.id) ? { ...p, status: 'trash' as const } : p))
      )
      setSelectedIds([])
      setBulkAction('bulk')
      toast({
        variant: 'default',
        title: `${targets.length} ${targets.length === 1 ? 'post' : 'posts'} moved to the Trash.`,
        action: {
          label: 'Undo',
          onClick: () => {
            setPosts((prev) =>
              prev.map((p) => {
                const orig = prevStatuses.get(p.id)
                return orig ? { ...p, status: orig } : p
              })
            )
          },
        },
      })
      return
    }

    if (bulkAction === 'restore') {
      setPosts((prev) =>
        prev.map((p) => (selectedIds.includes(p.id) ? { ...p, status: 'published' as const } : p))
      )
      setSelectedIds([])
      setBulkAction('bulk')
      toast({
        variant: 'success',
        title: `${targets.length} ${targets.length === 1 ? 'post' : 'posts'} restored.`,
      })
      return
    }

    if (bulkAction === 'delete') {
      setPosts((prev) => prev.filter((p) => !selectedIds.includes(p.id)))
      setSelectedIds([])
      setBulkAction('bulk')
      toast({
        variant: 'error',
        title: `${targets.length} ${targets.length === 1 ? 'post' : 'posts'} permanently deleted.`,
      })
    }
  }

  const applyFilters = () => {
    setAppliedDate(pendingDate)
    setAppliedCategory(pendingCategory)
    setPage(1)
  }

  const resetFilters = () => {
    setPendingDate('all')
    setPendingCategory('all')
    setAppliedDate('all')
    setAppliedCategory('all')
    setSearchQuery('')
    setPage(1)
  }

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault()
    const title = newPostTitle.trim()
    if (!title) return

    const created: Post = {
      id: String(Date.now()),
      title,
      slug: slugify(title),
      author: 'kaninrice',
      categories: [newPostCategory],
      tags: ['new'],
      comments: 0,
      date: '2026/09/10 at 12:00 pm',
      monthKey: '2026-09',
      status: newPostStatus,
    }
    setPosts((prev) => [created, ...prev])
    setNewPostTitle('')
    setCreateOpen(false)
    setCurrentFilter('all')
    toast({
      variant: 'success',
      title: newPostStatus === 'published' ? 'Post published.' : 'Draft created.',
      description: `"${created.title}" has been added to Posts.`,
    })
  }

  const activeFilterCount =
    (appliedDate !== 'all' ? 1 : 0) + (appliedCategory !== 'all' ? 1 : 0)

  const counts = {
    all: posts.length,
    published: posts.filter((p) => p.status === 'published').length,
    draft: posts.filter((p) => p.status === 'draft').length,
    trash: posts.filter((p) => p.status === 'trash').length,
  }

  const bulkSelector = (
    <div className="flex items-center gap-2">
      <div className="w-36 sm:w-40">
        <Select
          value={bulkAction}
          onValueChange={(val) => setBulkAction(val as typeof bulkAction)}
        >
          <SelectTrigger className="h-8 sm:h-7 text-[12px]" aria-label="Bulk actions">
            <SelectValue placeholder="Bulk actions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bulk">Bulk actions</SelectItem>
            <SelectItem value="trash">Move to Trash</SelectItem>
            <SelectItem value="restore">Restore to Published</SelectItem>
            <SelectItem value="delete">Delete Permanently</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="button" variant="secondary" size="sm" onClick={applyBulkAction}>
        Apply
      </Button>
    </div>
  )

  return (
    <div className="bg-wp-surface border border-wp-border rounded shadow-sm p-3.5 sm:p-5 space-y-4">
      {/* Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-wp-border-light">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-[20px] font-bold text-wp-text">Posts</h3>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="gap-1 font-semibold"
            onClick={() => setCreateOpen(true)}
          >
            <Plus size={14} /> Add New Post
          </Button>
        </div>
        <SearchInput
          inputSize="sm"
          placeholder="Search posts..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setPage(1)
          }}
          onClear={() => {
            setSearchQuery('')
            setPage(1)
          }}
          className="w-full sm:w-64"
        />
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center text-[13px] text-wp-muted gap-x-2 gap-y-1 select-none">
        {(
          [
            { key: 'all', label: 'All', count: counts.all },
            { key: 'published', label: 'Published', count: counts.published },
            { key: 'draft', label: 'Drafts', count: counts.draft },
            { key: 'trash', label: 'Trash', count: counts.trash },
          ] as const
        ).map((tab, idx) => (
          <React.Fragment key={tab.key}>
            {idx > 0 && <span aria-hidden="true" className="text-wp-border">|</span>}
            <button
              type="button"
              onClick={() => {
                setCurrentFilter(tab.key)
                setPage(1)
              }}
              className={cn(
                'hover:underline cursor-pointer bg-transparent border-none p-0 text-[13px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary',
                currentFilter === tab.key ? 'text-wp-text font-semibold' : 'text-wp-link'
              )}
            >
              {tab.label} <span className="text-wp-muted tabular-nums">({tab.count})</span>
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Filter / Bulk Actions Bar */}
      <div className="space-y-2.5 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {bulkSelector}

            {/* Desktop inline filters */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-36">
                <Select value={pendingDate} onValueChange={setPendingDate}>
                  <SelectTrigger className="h-7 text-[12px]" aria-label="Filter by date">
                    <SelectValue placeholder="All dates" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All dates</SelectItem>
                    <SelectItem value="2026-09">September 2026</SelectItem>
                    <SelectItem value="2026-08">August 2026</SelectItem>
                    <SelectItem value="2026-07">July 2026</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-40">
                <Select value={pendingCategory} onValueChange={setPendingCategory}>
                  <SelectTrigger className="h-7 text-[12px]" aria-label="Filter by category">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Uncategorized">Uncategorized</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Development">Development</SelectItem>
                    <SelectItem value="Accessibility">Accessibility</SelectItem>
                    <SelectItem value="UX">UX</SelectItem>
                    <SelectItem value="News & Updates">News &amp; Updates</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="button" variant="secondary" size="sm" onClick={applyFilters}>
                Filter
              </Button>
              {(activeFilterCount > 0 || searchQuery.trim()) && (
                <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
                  Reset
                </Button>
              )}
            </div>

            {/* Mobile filter toggle */}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="sm:hidden gap-1.5"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-expanded={mobileFiltersOpen}
            >
              <SlidersHorizontal size={13} />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </Button>
          </div>

          <div className="text-[12px] text-wp-muted tabular-nums">
            {filteredPosts.length} {filteredPosts.length === 1 ? 'item' : 'items'}
          </div>
        </div>

        {/* Mobile expandable filters */}
        {mobileFiltersOpen && (
          <div className="sm:hidden grid grid-cols-1 gap-2 p-3 rounded border border-wp-border-light bg-wp-surface-alt">
            <Select value={pendingDate} onValueChange={setPendingDate}>
              <SelectTrigger aria-label="Filter by date">
                <SelectValue placeholder="All dates" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All dates</SelectItem>
                <SelectItem value="2026-09">September 2026</SelectItem>
                <SelectItem value="2026-08">August 2026</SelectItem>
                <SelectItem value="2026-07">July 2026</SelectItem>
              </SelectContent>
            </Select>
            <Select value={pendingCategory} onValueChange={setPendingCategory}>
              <SelectTrigger aria-label="Filter by category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Uncategorized">Uncategorized</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Development">Development</SelectItem>
                <SelectItem value="Accessibility">Accessibility</SelectItem>
                <SelectItem value="UX">UX</SelectItem>
                <SelectItem value="News & Updates">News &amp; Updates</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2 pt-1">
              <Button type="button" variant="secondary" size="sm" onClick={applyFilters} className="flex-1">
                Apply Filters
              </Button>
              {(activeFilterCount > 0 || searchQuery.trim()) && (
                <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
                  Reset
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Posts Table */}
      <TableWrapper className="border border-wp-border rounded-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-9">
                <Checkbox
                  checked={allPageSelected}
                  onCheckedChange={(checked) => handleSelectAll(Boolean(checked))}
                  aria-label="Select all posts on this page"
                />
              </TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="w-28 hidden md:table-cell">Author</TableHead>
              <TableHead className="w-36 hidden md:table-cell">Categories</TableHead>
              <TableHead className="w-32 hidden lg:table-cell">Tags</TableHead>
              <TableHead className="w-16 text-center hidden md:table-cell">
                <span title="Comments" aria-label="Comments">
                  <MessageSquare size={14} className="mx-auto" />
                </span>
              </TableHead>
              <TableHead className="w-44 hidden md:table-cell">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedPosts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-wp-muted">
                  No posts found matching the current criteria.
                </TableCell>
              </TableRow>
            ) : (
              paginatedPosts.map((post) => {
                const isExpanded = expandedIds.includes(post.id)
                return (
                  <React.Fragment key={post.id}>
                    <TableRow className="group">
                      <TableCell>
                        <Checkbox
                          checked={selectedIds.includes(post.id)}
                          onCheckedChange={() => toggleSelectOne(post.id)}
                          aria-label={`Select ${post.title}`}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 min-w-0">
                              <button
                                type="button"
                                onClick={() => startQuickEdit(post)}
                                className="text-left font-semibold text-wp-link hover:text-wp-link-hover hover:underline bg-transparent border-none p-0 cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
                              >
                                {post.title}
                              </button>
                              {post.status === 'draft' && (
                                <Badge variant="warning">Draft</Badge>
                              )}
                              {post.status === 'trash' && (
                                <Badge variant="danger">Trash</Badge>
                              )}
                            </div>

                            {/* Authentic WP mobile row disclosure toggle */}
                            <button
                              type="button"
                              onClick={() => toggleExpandRow(post.id)}
                              aria-expanded={isExpanded}
                              aria-label={isExpanded ? `Collapse details for ${post.title}` : `Show details for ${post.title}`}
                              className="md:hidden inline-flex items-center justify-center w-8 h-8 -my-1 -mr-1 rounded text-wp-muted hover:text-wp-text hover:bg-wp-bg shrink-0 bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
                            >
                              <ChevronDown
                                size={16}
                                className={cn('transition-transform duration-200', isExpanded && 'rotate-180')}
                              />
                            </button>
                          </div>

                          {/* Row Actions (always visible on mobile/touch & keyboard focus; reveal on hover on desktop) */}
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity">
                            {post.status !== 'trash' ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => startQuickEdit(post)}
                                  className="text-wp-link hover:underline p-0 bg-transparent border-none cursor-pointer text-[12px]"
                                >
                                  Edit
                                </button>
                                <span aria-hidden="true" className="text-wp-border">|</span>
                                <button
                                  type="button"
                                  onClick={() => startQuickEdit(post)}
                                  className="text-wp-link hover:underline p-0 bg-transparent border-none cursor-pointer text-[12px]"
                                >
                                  Quick Edit
                                </button>
                                <span aria-hidden="true" className="text-wp-border">|</span>
                                <button
                                  type="button"
                                  onClick={() => moveToTrash(post)}
                                  className="text-wp-danger-text hover:underline p-0 bg-transparent border-none cursor-pointer text-[12px]"
                                >
                                  Trash
                                </button>
                                <span aria-hidden="true" className="text-wp-border">|</span>
                                <button
                                  type="button"
                                  onClick={() => setViewingPost(post)}
                                  className="text-wp-link hover:underline p-0 bg-transparent border-none cursor-pointer text-[12px]"
                                >
                                  View
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPosts((prev) =>
                                      prev.map((p) =>
                                        p.id === post.id ? { ...p, status: 'published' } : p
                                      )
                                    )
                                    toast({ variant: 'success', title: 'Post restored.' })
                                  }}
                                  className="text-wp-link hover:underline p-0 bg-transparent border-none cursor-pointer text-[12px]"
                                >
                                  Restore
                                </button>
                                <span aria-hidden="true" className="text-wp-border">|</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPosts((prev) => prev.filter((p) => p.id !== post.id))
                                    toast({ variant: 'error', title: 'Post permanently deleted.' })
                                  }}
                                  className="text-wp-danger-text hover:underline p-0 bg-transparent border-none cursor-pointer text-[12px]"
                                >
                                  Delete Permanently
                                </button>
                              </>
                            )}
                          </div>

                          {/* Mobile inline disclosed metadata */}
                          {isExpanded && (
                            <dl className="md:hidden grid grid-cols-2 gap-x-4 gap-y-1.5 pt-2 mt-2 border-t border-wp-border-light text-[12px]">
                              <div>
                                <dt className="text-wp-muted">Author</dt>
                                <dd className="text-wp-text font-medium">{post.author}</dd>
                              </div>
                              <div>
                                <dt className="text-wp-muted">Comments</dt>
                                <dd className="text-wp-text font-medium tabular-nums">{post.comments}</dd>
                              </div>
                              <div className="col-span-2">
                                <dt className="text-wp-muted">Categories</dt>
                                <dd className="text-wp-text">{post.categories.join(', ')}</dd>
                              </div>
                              <div className="col-span-2">
                                <dt className="text-wp-muted">Tags</dt>
                                <dd className="text-wp-text">{post.tags.join(', ')}</dd>
                              </div>
                              <div className="col-span-2">
                                <dt className="text-wp-muted">Date</dt>
                                <dd className="text-wp-text capitalize">
                                  {post.status} — {post.date}
                                </dd>
                              </div>
                            </dl>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-wp-muted hidden md:table-cell">{post.author}</TableCell>
                      <TableCell className="text-wp-muted hidden md:table-cell">
                        {post.categories.join(', ')}
                      </TableCell>
                      <TableCell className="text-wp-muted hidden lg:table-cell">
                        {post.tags.join(', ')}
                      </TableCell>
                      <TableCell className="text-center hidden md:table-cell">
                        <span className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full bg-wp-surface-alt border border-wp-border text-[12px] font-semibold text-wp-text tabular-nums">
                          {post.comments}
                        </span>
                      </TableCell>
                      <TableCell className="text-[12px] text-wp-muted leading-tight hidden md:table-cell">
                        <span className="capitalize font-medium text-wp-text">{post.status}</span>
                        <br />
                        <span>{post.date}</span>
                      </TableCell>
                    </TableRow>

                    {/* Inline Quick Edit Row */}
                    {editingPostId === post.id && (
                      <TableRow className="bg-wp-surface-alt/70 border-y-2 border-wp-primary hover:bg-wp-surface-alt/70">
                        <TableCell colSpan={7} className="p-4 space-y-3">
                          <div className="text-[12px] font-bold text-wp-text uppercase tracking-wider">
                            Quick Edit
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                            <div>
                              <label htmlFor={`qe-title-${post.id}`} className="block text-[12px] font-medium text-wp-text mb-1">
                                Title
                              </label>
                              <Input
                                id={`qe-title-${post.id}`}
                                inputSize="sm"
                                value={editForm.title}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, title: e.target.value }))
                                }
                              />
                            </div>
                            <div>
                              <label htmlFor={`qe-slug-${post.id}`} className="block text-[12px] font-medium text-wp-text mb-1">
                                Slug
                              </label>
                              <Input
                                id={`qe-slug-${post.id}`}
                                inputSize="sm"
                                value={editForm.slug}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, slug: e.target.value }))
                                }
                              />
                            </div>
                            <div>
                              <label htmlFor={`qe-status-${post.id}`} className="block text-[12px] font-medium text-wp-text mb-1">
                                Status
                              </label>
                              <Select
                                value={editForm.status}
                                onValueChange={(val) =>
                                  setEditForm((f) => ({ ...f, status: val as Post['status'] }))
                                }
                              >
                                <SelectTrigger id={`qe-status-${post.id}`} className="h-8 sm:h-7 text-[12px]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="published">Published</SelectItem>
                                  <SelectItem value="draft">Draft</SelectItem>
                                  <SelectItem value="trash">Trash</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2 pt-2">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => setEditingPostId(null)}
                            >
                              Cancel
                            </Button>
                            <Button
                              type="button"
                              variant="primary"
                              size="sm"
                              onClick={() => saveQuickEdit(post.id)}
                            >
                              Update
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                )
              })
            )}
          </TableBody>
        </Table>
      </TableWrapper>

      {/* Footer Pagination */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        {bulkSelector}

        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

      {/* Add New Post Modal */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Add New Post</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreatePost}>
            <DialogBody className="space-y-4">
              <DialogDescription>
                Create a new draft or publish directly to your posts list.
              </DialogDescription>
              <div>
                <label htmlFor="new-post-title" className="block text-[12px] font-medium text-wp-text mb-1">
                  Title <span className="text-wp-danger-text">*</span>
                </label>
                <Input
                  id="new-post-title"
                  placeholder="Enter post title..."
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="new-post-category" className="block text-[12px] font-medium text-wp-text mb-1">
                    Category
                  </label>
                  <Select value={newPostCategory} onValueChange={setNewPostCategory}>
                    <SelectTrigger id="new-post-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Development">Development</SelectItem>
                      <SelectItem value="Design">Design</SelectItem>
                      <SelectItem value="Accessibility">Accessibility</SelectItem>
                      <SelectItem value="UX">UX</SelectItem>
                      <SelectItem value="News & Updates">News &amp; Updates</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="new-post-status" className="block text-[12px] font-medium text-wp-text mb-1">
                    Status
                  </label>
                  <Select
                    value={newPostStatus}
                    onValueChange={(val) => setNewPostStatus(val as 'published' | 'draft')}
                  >
                    <SelectTrigger id="new-post-status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </DialogBody>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Create Post
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Post Preview Modal */}
      <Dialog open={Boolean(viewingPost)} onOpenChange={(open) => !open && setViewingPost(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewingPost?.title}</DialogTitle>
          </DialogHeader>
          <DialogBody className="space-y-3">
            <DialogDescription>
              /{viewingPost?.slug} · By {viewingPost?.author} · {viewingPost?.date}
            </DialogDescription>
            <div className="flex flex-wrap gap-1.5">
              {viewingPost?.categories.map((cat) => (
                <Badge key={cat} variant="info">{cat}</Badge>
              ))}
              {viewingPost?.tags.map((tag) => (
                <Badge key={tag} variant="default">#{tag}</Badge>
              ))}
            </div>
            <p className="text-[13px] text-wp-text leading-relaxed pt-2 border-t border-wp-border-light">
              This is a live preview of <strong>{viewingPost?.title}</strong> inside the WandPress admin template.
            </p>
          </DialogBody>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setViewingPost(null)}>
              Close
            </Button>
            {viewingPost && (
              <Button
                type="button"
                variant="primary"
                onClick={() => {
                  startQuickEdit(viewingPost)
                  setViewingPost(null)
                }}
              >
                Quick Edit
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
