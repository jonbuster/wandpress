import { useState } from 'react'
import { Alert } from '../components/ui/alert'
import { Avatar } from '../components/ui/avatar'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardAccordion, CardContent, CardControls, CardFooter, CardHeader, CardTitle } from '../components/ui/card'
import { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Input } from '../components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableWrapper } from '../components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Textarea } from '../components/ui/textarea'
import { useToast } from '../components/ui/toast-context'
import { CodeBlock, Demo, Divider, SectionHeading, SubHeading } from './doc-primitives'

export function CoreSections() {
  const { toast } = useToast()
  const [savingBtn, setSavingBtn] = useState(false)

  const triggerLoadingDemo = () => {
    setSavingBtn(true)
    setTimeout(() => {
      setSavingBtn(false)
      toast({ variant: 'success', title: 'Action completed.' })
    }, 900)
  }

  return (
    <>
      {/* ---- Card / Accordion ---- */}
      <SectionHeading id="card">Card</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        The core layout unit. Use <code className="bg-wp-surface-alt px-1 rounded text-wp-text">CardAccordion</code> for collapsible panels powered by Radix UI Collapsible — keyboard accessible, animated, no height hacks.
      </p>

      <SubHeading>CardAccordion (collapsible)</SubHeading>
      <Demo
        preview={
          <CardAccordion title="Site Health Status" className="w-full mb-0">
            <CardContent>
              <p>Your site&apos;s health is looking good.</p>
            </CardContent>
          </CardAccordion>
        }
        code={`import { CardAccordion, CardContent } from 'wandpress'

<CardAccordion title="Site Health Status" defaultOpen={true}>
  <CardContent>
    <p>Your site's health is looking good.</p>
  </CardContent>
</CardAccordion>`}
      />

      <SubHeading>Static Card</SubHeading>
      <Demo
        preview={
          <Card className="w-full mb-0">
            <CardHeader>
              <CardTitle>At a Glance</CardTitle>
              <CardControls>
                <Button variant="primary" size="sm">Add New</Button>
              </CardControls>
            </CardHeader>
            <CardContent>Content goes here.</CardContent>
            <CardFooter>WordPress 7.1 running GeneratePress theme.</CardFooter>
          </Card>
        }
        code={`import { Card, CardHeader, CardTitle, CardContent, CardFooter } from 'wandpress'

<Card>
  <CardHeader>
    <CardTitle>At a Glance</CardTitle>
    <CardControls>
      <Button variant="primary" size="sm">Add New</Button>
    </CardControls>
  </CardHeader>
  <CardContent>Content goes here.</CardContent>
  <CardFooter>WordPress 7.1 running GeneratePress theme.</CardFooter>
</Card>`}
      />

      <Divider />

      {/* ---- Button ---- */}
      <SectionHeading id="button">Button</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Five variants, four sizes, plus a built-in <code className="bg-wp-surface-alt px-1 rounded text-wp-text">loading</code> state. All accessible with keyboard focus rings.
      </p>
      <Demo
        preview={
          <>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="link">Link</Button>
          </>
        }
        code={`import { Button } from 'wandpress'

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button variant="link">Link</Button>`}
      />
      <Demo
        preview={
          <>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="default">Default</Button>
            <Button variant="primary" size="lg">Large</Button>
            <Button variant="primary" loading={savingBtn} onClick={triggerLoadingDemo}>
              {savingBtn ? 'Saving…' : 'Click to Save'}
            </Button>
            <Button variant="primary" disabled>Disabled</Button>
          </>
        }
        code={`<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button loading={isSaving}>Save Changes</Button>
<Button disabled>Disabled</Button>`}
      />

      <Divider />

      {/* ---- Badge ---- */}
      <SectionHeading id="badge">Badge</SectionHeading>
      <Demo
        preview={
          <>
            <Badge variant="default">Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success">Published</Badge>
            <Badge variant="warning">Draft</Badge>
            <Badge variant="danger">Error</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="neutral">Neutral</Badge>
          </>
        }
        code={`import { Badge } from 'wandpress'

<Badge variant="default">Default</Badge>
<Badge variant="success">Published</Badge>
<Badge variant="warning">Draft</Badge>
<Badge variant="danger">Error</Badge>
<Badge variant="info">Info</Badge>`}
      />

      <Divider />

      {/* ---- Avatar ---- */}
      <SectionHeading id="avatar">Avatar</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        User profile avatars with automatic error-to-initials fallback and shape variants (circle, rounded, square).
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap items-center gap-3">
            <Avatar fallback="A" size="xs" />
            <Avatar fallback="WP" size="sm" />
            <Avatar fallback="KR" size="default" />
            <Avatar fallback="AD" size="lg" shape="rounded" />
            <Avatar fallback="SU" size="xl" shape="square" />
          </div>
        }
        code={`import { Avatar } from 'wandpress'

{/* Sizes: xs | sm | default | lg | xl */}
{/* Shapes: circle | rounded | square */}
<Avatar fallback="KR" size="default" />
<Avatar fallback="AD" size="lg" shape="rounded" />
<Avatar fallback="SU" size="xl" shape="square" />`}
      />

      <Divider />

      {/* ---- Alert ---- */}
      <SectionHeading id="alert">Alert</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        WordPress-style left-border notices. Add <code className="bg-wp-surface-alt px-1 rounded text-wp-text">dismissible</code> prop for a close button.
      </p>
      <div className="mb-6">
        <Alert variant="success" title="Settings saved." dismissible>
          Your changes have been saved successfully.
        </Alert>
        <Alert variant="warning" title="Warning." dismissible>
          Your PHP version is out of date. Please upgrade.
        </Alert>
        <Alert variant="error" title="Error." dismissible>
          Could not connect to the database.
        </Alert>
        <Alert variant="info" title="Update available." dismissible>
          WandPress 2.0 is available. <a href="#installation">Update now</a>.
        </Alert>
      </div>
      <CodeBlock
        code={`import { Alert } from 'wandpress'

<Alert variant="success" title="Settings saved." dismissible>
  Your changes have been saved successfully.
</Alert>

<Alert variant="warning" title="Warning." dismissible>
  Your PHP version is out of date.
</Alert>

<Alert variant="error" title="Error." dismissible>
  Could not connect to the database.
</Alert>

<Alert variant="info" title="Update available." dismissible>
  WandPress 2.0 is available. <a href="#installation">Update now</a>.
</Alert>`}
      />

      <Divider />

      {/* ---- Dialog ---- */}
      <SectionHeading id="dialog">Dialog (Modal)</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        Powered by Radix UI Dialog — focus trapped inside, ESC to close, click outside to close, and responsive viewport insets on mobile.
      </p>
      <Demo
        preview={
          <div className="flex flex-wrap gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="primary">Open Modal</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Post Settings</DialogTitle>
                </DialogHeader>
                <DialogBody>
                  <DialogDescription className="mb-3">
                    Update post metadata and internal editorial notes.
                  </DialogDescription>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="demo-post-title" className="block text-[12px] font-medium text-wp-text mb-1">
                        Post Title
                      </label>
                      <Input id="demo-post-title" defaultValue="Hello world!" />
                    </div>
                    <div>
                      <label htmlFor="demo-post-notes" className="block text-[12px] font-medium text-wp-text mb-1">
                        Notes
                      </label>
                      <Textarea id="demo-post-notes" rows={3} placeholder="Internal notes..." />
                    </div>
                  </div>
                </DialogBody>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button
                      variant="primary"
                      onClick={() => toast({ variant: 'success', title: 'Post settings saved.' })}
                    >
                      Save Changes
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="danger">Delete</Button>
              </DialogTrigger>
              <DialogContent size="sm">
                <DialogHeader>
                  <DialogTitle>Delete Post?</DialogTitle>
                </DialogHeader>
                <DialogBody>
                  <DialogDescription>
                    Are you sure you want to permanently delete <strong>Hello world!</strong>? This cannot be undone.
                  </DialogDescription>
                </DialogBody>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button
                      variant="danger"
                      onClick={() => toast({ variant: 'error', title: 'Post deleted.' })}
                    >
                      Yes, Delete
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        }
        code={`import {
  Dialog, DialogTrigger, DialogClose, DialogContent,
  DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter, Button, Input
} from 'wandpress'

<Dialog>
  <DialogTrigger asChild>
    <Button variant="primary">Open Modal</Button>
  </DialogTrigger>
  <DialogContent size="default"> {/* sm | default | lg | xl */}
    <DialogHeader>
      <DialogTitle>Edit Post Settings</DialogTitle>
    </DialogHeader>
    <DialogBody>
      <DialogDescription className="mb-3">
        Update post metadata.
      </DialogDescription>
      <Input defaultValue="Hello world!" />
    </DialogBody>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="ghost">Cancel</Button>
      </DialogClose>
      <Button variant="primary">Save Changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}
      />

      <Divider />

      {/* ---- Form ---- */}
      <SectionHeading id="form">Form Elements</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        WordPress-styled <code className="bg-wp-surface-alt px-1 rounded text-wp-text">Input</code> and <code className="bg-wp-surface-alt px-1 rounded text-wp-text">Textarea</code> with mobile zoom-safe sizing and <code className="bg-wp-surface-alt px-1 rounded text-wp-text">error</code> validation state.
      </p>
      <Demo
        preview={
          <div className="w-full space-y-3">
            <div>
              <label htmlFor="demo-site-title" className="block text-[12px] font-medium text-wp-text mb-1">
                Site Title <span className="text-wp-danger-text">*</span>
              </label>
              <Input id="demo-site-title" placeholder="My Website" />
            </div>
            <div>
              <label htmlFor="demo-invalid-slug" className="block text-[12px] font-medium text-wp-text mb-1">
                Permalink Slug (Error State)
              </label>
              <Input id="demo-invalid-slug" defaultValue="invalid slug!" error aria-describedby="demo-slug-err" />
              <p id="demo-slug-err" className="text-[12px] text-wp-danger-text mt-1">
                Slugs may only contain lowercase letters, numbers, and hyphens.
              </p>
            </div>
            <div>
              <label htmlFor="demo-bio" className="block text-[12px] font-medium text-wp-text mb-1">
                Bio
              </label>
              <Textarea id="demo-bio" rows={3} placeholder="Tell us about yourself..." />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">Save Changes</Button>
              <Button variant="ghost">Reset</Button>
            </div>
          </div>
        }
        code={`import { Input, Textarea } from 'wandpress'

<div>
  <label htmlFor="site-title" className="block text-[12px] font-medium mb-1">
    Site Title <span className="text-wp-danger-text">*</span>
  </label>
  <Input id="site-title" placeholder="My Website" />
</div>

<Input error defaultValue="invalid slug!" />
<Textarea rows={3} placeholder="Tell us about yourself..." />`}
      />

      <Divider />

      {/* ---- Table ---- */}
      <SectionHeading id="table">Table</SectionHeading>
      <CardAccordion title="Recent Posts" defaultOpen={true} className="mb-6">
        <CardContent className="p-0">
          <TableWrapper>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { title: 'Hello world!', author: 'Admin', status: 'success' as const, statusLabel: 'Published', date: 'Sep 5, 2026' },
                  { title: 'My First Draft', author: 'Admin', status: 'warning' as const, statusLabel: 'Draft', date: 'Sep 8, 2026' },
                  { title: 'Getting Started with WandPress', author: 'Editor', status: 'info' as const, statusLabel: 'Pending', date: 'Sep 9, 2026' },
                ].map((row) => (
                  <TableRow key={row.title}>
                    <TableCell>
                      <a href="#template-posts" className="text-wp-link hover:text-wp-link-hover font-medium">
                        {row.title}
                      </a>
                    </TableCell>
                    <TableCell className="text-wp-muted">{row.author}</TableCell>
                    <TableCell><Badge variant={row.status}>{row.statusLabel}</Badge></TableCell>
                    <TableCell className="text-wp-muted whitespace-nowrap">{row.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableWrapper>
        </CardContent>
      </CardAccordion>

      <CodeBlock
        code={`import {
  TableWrapper, Table, TableHeader, TableBody,
  TableRow, TableHead, TableCell, Badge
} from 'wandpress'

<TableWrapper>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Title</TableHead>
        <TableHead>Status</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell><a href="/posts/1">Hello world!</a></TableCell>
        <TableCell><Badge variant="success">Published</Badge></TableCell>
      </TableRow>
    </TableBody>
  </Table>
</TableWrapper>`}
      />

      <Divider />

      {/* ---- Tabs ---- */}
      <SectionHeading id="tabs">Tabs</SectionHeading>
      <p className="text-[13px] text-wp-muted mb-4">
        WordPress-style border-bottom tabs powered by Radix UI — keyboard navigable, ARIA-labelled, and horizontally scrollable on narrow viewports.
      </p>
      <Demo
        preview={
          <div className="w-full min-w-0">
            <Tabs defaultValue="published">
              <TabsList>
                <TabsTrigger value="published">Published</TabsTrigger>
                <TabsTrigger value="drafts">Drafts</TabsTrigger>
                <TabsTrigger value="trash">Trash</TabsTrigger>
              </TabsList>
              <TabsContent value="published">
                <p className="text-[13px] text-wp-text">Showing <strong>1</strong> published post.</p>
              </TabsContent>
              <TabsContent value="drafts">
                <p className="text-[13px] text-wp-muted">No drafts found.</p>
              </TabsContent>
              <TabsContent value="trash">
                <p className="text-[13px] text-wp-muted">Trash is empty.</p>
              </TabsContent>
            </Tabs>
          </div>
        }
        code={`import { Tabs, TabsList, TabsTrigger, TabsContent } from 'wandpress'

<Tabs defaultValue="published">
  <TabsList>
    <TabsTrigger value="published">Published</TabsTrigger>
    <TabsTrigger value="drafts">Drafts</TabsTrigger>
    <TabsTrigger value="trash">Trash</TabsTrigger>
  </TabsList>
  <TabsContent value="published">
    Showing 1 published post.
  </TabsContent>
  <TabsContent value="drafts">
    No drafts found.
  </TabsContent>
</Tabs>`}
      />
    </>
  )
}
