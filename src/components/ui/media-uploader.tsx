import * as React from 'react'
import { UploadCloud, File as FileIcon, X, Image as ImageIcon, AlertCircle } from 'lucide-react'
import { Button } from './button'
import { cn } from '../../lib/utils'

export interface UploadedFile {
  id: string
  name: string
  size: string
  type: string
}

interface MediaUploaderProps extends React.HTMLAttributes<HTMLDivElement> {
  maxSizeMB?: number
  accept?: string
  initialFiles?: UploadedFile[]
  onFilesSelected?: (files: File[]) => void
  onFileRemove?: (id: string) => void
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function MediaUploader({
  maxSizeMB = 64,
  accept = 'image/*,video/*,audio/*,.pdf,.doc,.docx',
  initialFiles = [],
  onFilesSelected,
  onFileRemove,
  className,
  ...props
}: MediaUploaderProps) {
  const [isDragging, setIsDragging] = React.useState(false)
  const [files, setFiles] = React.useState<UploadedFile[]>(initialFiles)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const processFiles = (incoming: File[]) => {
    const maxBytes = maxSizeMB * 1024 * 1024
    const accepted: File[] = []
    const rejected: string[] = []

    for (const file of incoming) {
      if (file.size > maxBytes) {
        rejected.push(`${file.name} (${formatFileSize(file.size)})`)
      } else {
        accepted.push(file)
      }
    }

    if (rejected.length > 0) {
      setErrorMsg(
        `Skipped ${rejected.join(', ')} — exceeds the ${maxSizeMB} MB upload limit.`
      )
    } else {
      setErrorMsg(null)
    }

    if (accepted.length > 0) {
      const formatted: UploadedFile[] = accepted.map((f) => ({
        id: Math.random().toString(36).substring(2),
        name: f.name,
        size: formatFileSize(f.size),
        type: f.type,
      }))
      setFiles((prev) => [...prev, ...formatted])
      onFilesSelected?.(accepted)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files?.length) {
      processFiles(Array.from(e.dataTransfer.files))
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      processFiles(Array.from(e.target.files))
    }
    e.target.value = ''
  }

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
    onFileRemove?.(id)
  }

  return (
    <div className={cn('w-full space-y-4', className)} {...props}>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center p-5 sm:p-8 text-center rounded border-2 border-dashed transition-colors',
          isDragging
            ? 'border-wp-primary bg-wp-primary-light/20'
            : 'border-wp-border bg-wp-surface-alt/40 hover:bg-wp-surface-alt/70'
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-wp-surface border border-wp-border text-wp-muted shadow-sm mb-3">
          <UploadCloud size={24} />
        </div>
        <h3 className="text-[14px] font-semibold text-wp-text mb-1">
          Drop files anywhere to upload
        </h3>
        <p className="text-[12px] text-wp-muted mb-4">or</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          className="hidden"
          onChange={handleFileInput}
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => inputRef.current?.click()}
        >
          Select Files
        </Button>
        <p className="text-[12px] text-wp-muted mt-4">
          Maximum upload file size: {maxSizeMB} MB.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded border border-wp-danger/40 bg-wp-danger-bg px-3 py-2 text-[12px] text-wp-danger-text"
        >
          <AlertCircle size={15} className="shrink-0 mt-0.5" />
          <span className="flex-1 min-w-0">{errorMsg}</span>
        </div>
      )}

      {files.length > 0 && (
        <div className="rounded border border-wp-border bg-wp-surface divide-y divide-wp-border-light text-[13px]">
          <div className="px-3 py-2 bg-wp-surface-alt font-semibold text-[11px] text-wp-muted uppercase tracking-wider">
            Uploaded Media ({files.length})
          </div>
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center justify-between gap-2 px-3 py-2.5 hover:bg-wp-surface-alt/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                {file.type.startsWith('image/') ? (
                  <ImageIcon size={16} className="text-wp-primary shrink-0" />
                ) : (
                  <FileIcon size={16} className="text-wp-muted shrink-0" />
                )}
                <span className="font-medium text-wp-text truncate">
                  {file.name}
                </span>
                <span className="text-[12px] text-wp-muted shrink-0 tabular-nums">
                  ({file.size})
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(file.id)}
                aria-label={`Remove ${file.name}`}
                className="text-wp-muted hover:text-wp-danger-text p-1.5 rounded transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-primary"
                title="Remove file"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { MediaUploader }
