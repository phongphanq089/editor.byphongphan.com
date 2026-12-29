import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/registry/")({
  component: RegistryPage,
})

function RegistryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
      <h1 className="text-3xl font-semibold tracking-tight">Registry</h1>
      <p className="mt-3 text-base leading-relaxed text-foreground/80">
        Available registry items declared in{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
          registry.json
        </code>
        . Once built with{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
          pnpm registry:build
        </code>
        , installable JSON files will be served from{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
          /r/&lt;name&gt;.json
        </code>
        .
      </p>

      <div className="mt-8 rounded-xl border border-border p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold">editor</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/80 sm:text-[15px]">
              Modular Lexical rich text editor with Base UI toolbar, Markdown
              shortcuts, Shiki code highlighting, and custom nodes.
            </p>
          </div>
          <span className="shrink-0 rounded-md border border-border bg-muted px-2.5 py-1 font-mono text-xs">
            registry:block
          </span>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-muted p-3.5 font-mono text-[13px] leading-6">
          npx shadcn@latest add https://editor.byphongphan.com/r/editor.json
        </pre>
      </div>
    </div>
  )
}
