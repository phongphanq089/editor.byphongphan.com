import { createFileRoute } from "@tanstack/react-router"

import { CodeBlock } from "@/components/docs/code-block"
import type { TocItem } from "@/components/docs/docs-nav"
import {
  DocsHeading,
  DocsPageLayout,
  DocsSection,
} from "@/components/docs/docs-page-layout"

export const Route = createFileRoute("/docs/adapters")({
  component: DocsAdaptersPage,
})

const TOC: ReadonlyArray<TocItem> = [
  { id: "upload-image", label: "onUploadImage" },
  { id: "media-picker", label: "renderMediaPicker" },
  { id: "save-status", label: "onSave & documentId" },
]

const UPLOAD_ADAPTER_CODE = `import { Editor, type EditorProps } from "@/registry/editor"

const handleUploadImage: NonNullable<EditorProps["onUploadImage"]> = async (
  file,
  { signal, onProgress }
) => {
  const formData = new FormData()
  formData.append("file", file)

  onProgress(25, 0)

  const response = await fetch("/api/uploads/image", {
    method: "POST",
    body: formData,
    signal,
  })

  if (!response.ok) {
    throw new Error("Image upload failed")
  }

  onProgress(100, 0)
  const result = (await response.json()) as {
    url: string
    id: string
  }

  return {
    url: result.url,
    altText: file.name,
    serverId: result.id,
  }
}

export function PostEditor() {
  return <Editor onUploadImage={handleUploadImage} />
}`

const MEDIA_PICKER_CODE = `import { Editor } from "@/registry/editor"
import { MediaLibraryDialog } from "@/components/media-library-dialog"

export function CmsEditor() {
  return (
    <Editor
      renderMediaPicker={({ open, onOpenChange, allowedKinds, onSelect }) => (
        <MediaLibraryDialog
          open={open}
          onOpenChange={onOpenChange}
          accept={allowedKinds}
          onPick={(asset) => {
            onSelect({ url: asset.url, altText: asset.alt })
            onOpenChange(false)
          }}
        />
      )}
    />
  )
}`

const SAVE_STATUS_CODE = `<Editor
  documentId="post-204"
  onSave={async (data) => {
    if (!data || data.isEmpty) return
    await savePost("post-204", data.json)
  }}
/>`

function DocsAdaptersPage() {
  return (
    <DocsPageLayout
      title="Adapters & Media"
      description="Connect your own upload endpoints, asset library modals, and save handlers without modifying internal editor nodes."
      toc={TOC}
    >
      <DocsSection id="upload-image">
        <DocsHeading>onUploadImage</DocsHeading>
        <p className="mt-3">
          Pass{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onUploadImage
          </code>{" "}
          to handle local image files selected in the insert-image dialog. The
          adapter receives the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            File
          </code>{" "}
          and a context object with an{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            AbortSignal
          </code>{" "}
          plus{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onProgress(percent, speedMBs)
          </code>
          .
        </p>
        <CodeBlock
          filename="Upload adapter example"
          language="tsx"
          code={UPLOAD_ADAPTER_CODE}
        />
      </DocsSection>

      <DocsSection id="media-picker">
        <DocsHeading>renderMediaPicker</DocsHeading>
        <p className="mt-3">
          Provide{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            renderMediaPicker
          </code>{" "}
          to let authors choose existing assets from your CMS or object storage.
          The editor passes{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            open
          </code>
          ,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onOpenChange
          </code>
          ,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            allowedKinds
          </code>{" "}
          (
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            "image" | "video" | "audio"
          </code>
          ), and{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onSelect
          </code>
          .
        </p>
        <CodeBlock
          filename="Custom media picker"
          language="tsx"
          code={MEDIA_PICKER_CODE}
        />
      </DocsSection>

      <DocsSection id="save-status">
        <DocsHeading>onSave &amp; documentId</DocsHeading>
        <p className="mt-3">
          When using the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            default
          </code>{" "}
          variant (or{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            features.statusBar: true
          </code>
          ), passing{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            documentId
          </code>{" "}
          and{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onSave
          </code>{" "}
          displays the document identifier and enables the save action in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            EditorStatusBar
          </code>
          .
        </p>
        <CodeBlock
          filename="Status bar save action"
          language="tsx"
          code={SAVE_STATUS_CODE}
        />
      </DocsSection>
    </DocsPageLayout>
  )
}
