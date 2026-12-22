import { Upload, X } from "lucide-react"
import { type DragEvent, useRef, useState } from "react"

import { cn } from "../utils/cn"

export interface FileUploadItem {
  id: string
  name: string
  size: number
  type: string
  rawFile?: File
}

export interface FileUploadHandlerArgs {
  item: FileUploadItem
  signal: AbortSignal
  onProgress: (percent: number, speedMBs: number) => void
}

export interface FileUploadProps {
  maxFiles?: number
  maxSizeMB?: number
  allowedMimes?: string[]
  storageKey?: string | null
  dropzoneTitle?: string
  onRevert?: () => void | Promise<void>
  onUpload: (
    args: FileUploadHandlerArgs
  ) => Promise<{ serverId?: string } | undefined | void>
  className?: string
}

function matchesMime(fileType: string, allowedMimes?: string[]): boolean {
  if (!allowedMimes || allowedMimes.length === 0) return true
  return allowedMimes.some((pattern) => {
    if (pattern.endsWith("/*")) {
      const prefix = pattern.slice(0, -1)
      return fileType.startsWith(prefix)
    }
    return fileType === pattern
  })
}

export function FileUpload({
  maxSizeMB = 10,
  allowedMimes,
  dropzoneTitle = "Drag & drop your file here, or browse files",
  onRevert,
  onUpload,
  className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [fileName, setFileName] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setError(null)

    if (!matchesMime(file.type, allowedMimes)) {
      setError("Unsupported file type.")
      return
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File exceeds ${maxSizeMB} MB limit.`)
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setUploading(true)
    setProgress(0)
    setFileName(file.name)

    try {
      await onUpload({
        item: {
          id: `${Date.now()}-${file.name}`,
          name: file.name,
          size: file.size,
          type: file.type,
          rawFile: file,
        },
        signal: controller.signal,
        onProgress: (percent) => {
          setProgress(Math.max(0, Math.min(100, percent)))
        },
      })
      setProgress(100)
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err instanceof Error ? err.message : "Upload failed.")
        setFileName(null)
      }
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    void handleFile(event.dataTransfer.files?.[0])
  }

  const handleClear = async () => {
    abortRef.current?.abort()
    setFileName(null)
    setProgress(0)
    setError(null)
    if (inputRef.current) inputRef.current.value = ""
    await onRevert?.()
  }

  const accept = allowedMimes?.join(",")

  return (
    <div className={cn("space-y-2", className)}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-6 text-center transition-colors",
          dragging
            ? "border-primary bg-primary/5"
            : "border-border bg-muted/30 hover:bg-muted/50"
        )}
      >
        <Upload className="size-5 text-muted-foreground" />
        <p className="text-xs font-medium text-foreground">{dropzoneTitle}</p>
        <p className="text-[11px] text-muted-foreground">
          Max size: {maxSizeMB} MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
      </div>

      {fileName && (
        <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{fileName}</p>
            {uploading && (
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => void handleClear()}
            className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Remove file"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
