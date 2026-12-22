import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/docs/")({
  component: DocsPage,
})

function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
      <h1 className="text-3xl font-semibold tracking-tight">Documentation</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Add installation guides, API reference for <code>EditorProps</code>,
        feature flags (<code>EditorFeatures</code>), and custom node adapters
        here.
      </p>
    </div>
  )
}
