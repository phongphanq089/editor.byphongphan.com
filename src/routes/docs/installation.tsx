import { createFileRoute } from "@tanstack/react-router"

import { CliTabs } from "@/components/docs/cli-tabs"
import { CodeBlock } from "@/components/docs/code-block"
import type { TocItem } from "@/components/docs/docs-nav"
import {
  DocsHeading,
  DocsPageLayout,
  DocsSection,
} from "@/components/docs/docs-page-layout"

export const Route = createFileRoute("/docs/installation")({
  component: DocsInstallationPage,
})

const TOC: ReadonlyArray<TocItem> = [
  { id: "prerequisites", label: "Prerequisites" },
  { id: "add-via-cli", label: "Add via shadcn CLI" },
  { id: "dependencies", label: "Installed dependencies" },
  { id: "css-theme", label: "CSS & theme tokens" },
  { id: "ssr", label: "SSR & client boundaries" },
]

const TANSTACK_SSR_CODE = `import { ClientOnly } from "@tanstack/react-router"
import { Editor } from "@/registry/editor"

export function EditorWrapper() {
  return (
    <ClientOnly fallback={<div className="h-80 rounded-xl border border-border bg-muted/20" />}>
      <Editor variant="default" />
    </ClientOnly>
  )
}`

const NEXT_CLIENT_CODE = `"use client"

import { Editor } from "@/registry/editor"

export function EditorWrapper() {
  return <Editor variant="default" />
}`

const NPM_PACKAGES = [
  "lexical",
  "@lexical/react",
  "@lexical/rich-text",
  "@lexical/code",
  "@lexical/code-shiki",
  "@lexical/html",
  "@lexical/link",
  "@lexical/list",
  "@lexical/markdown",
  "@lexical/selection",
  "@lexical/utils",
  "@base-ui/react",
  "lucide-react",
  "clsx",
  "tailwind-merge",
]

const REGISTRY_PRIMITIVES = [
  "badge",
  "button",
  "dialog",
  "dropdown-menu",
  "input",
  "label",
  "popover",
  "separator",
  "tabs",
  "tooltip",
]

function DocsInstallationPage() {
  return (
    <DocsPageLayout
      title="Installation"
      description="Install the editor block via the shadcn CLI and verify CSS tokens and SSR boundaries."
      toc={TOC}
    >
      <DocsSection id="prerequisites">
        <DocsHeading>Prerequisites</DocsHeading>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>React 19 (or React 18+) with TypeScript enabled.</li>
          <li>
            Tailwind CSS v4 configured with semantic theme tokens (
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
              --background
            </code>
            ,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
              --foreground
            </code>
            ,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
              --border
            </code>
            ,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
              --muted
            </code>
            ).
          </li>
          <li>
            A configured{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
              components.json
            </code>{" "}
            for the shadcn CLI.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="add-via-cli">
        <DocsHeading>Add via shadcn CLI</DocsHeading>
        <p className="mt-3">
          Run the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            shadcn
          </code>{" "}
          CLI to copy the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            editor
          </code>{" "}
          block and its required UI primitives into your workspace:
        </p>
        <CliTabs />
      </DocsSection>

      <DocsSection id="dependencies">
        <DocsHeading>Installed dependencies</DocsHeading>
        <p className="mt-3">
          The registry manifest in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            registry.json
          </code>{" "}
          declares the following npm packages and shadcn UI primitives:
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-4">
            <p className="text-[13px] font-medium text-foreground">
              npm dependencies
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {NPM_PACKAGES.map((pkg) => (
                <li
                  key={pkg}
                  className="rounded-sm border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs text-foreground"
                >
                  {pkg}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border p-4">
            <p className="text-[13px] font-medium text-foreground">
              shadcn registryDependencies
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {REGISTRY_PRIMITIVES.map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DocsSection>

      <DocsSection id="css-theme">
        <DocsHeading>CSS &amp; theme tokens</DocsHeading>
        <p className="mt-3">
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            editor.tsx
          </code>{" "}
          imports{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            ./styles/lexical-editor.css
          </code>{" "}
          automatically. Ensure your global stylesheet defines the standard
          shadcn color tokens for both{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            :root
          </code>{" "}
          and{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            .dark
          </code>{" "}
          classes so the toolbar, code gutters, and dialogs adapt to your theme.
        </p>
      </DocsSection>

      <DocsSection id="ssr">
        <DocsHeading>SSR &amp; client boundaries</DocsHeading>
        <p className="mt-3">
          Lexical relies on browser DOM APIs and{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            contentEditable
          </code>
          . In SSR frameworks, render{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            &lt;Editor /&gt;
          </code>{" "}
          inside a client-only boundary.
        </p>
        <CodeBlock
          filename="TanStack Start (ClientOnly)"
          language="tsx"
          code={TANSTACK_SSR_CODE}
        />
        <CodeBlock
          filename="Next.js App Router"
          language="tsx"
          code={NEXT_CLIENT_CODE}
        />
      </DocsSection>
    </DocsPageLayout>
  )
}
