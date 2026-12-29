import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"

import { CodeBlock } from "@/components/docs/code-block"
import type { TocItem } from "@/components/docs/docs-nav"
import {
  DocsHeading,
  DocsPageLayout,
  DocsSection,
} from "@/components/docs/docs-page-layout"

export const Route = createFileRoute("/docs/")({
  component: DocsIntroductionPage,
})

const TOC: ReadonlyArray<TocItem> = [
  { id: "architecture", label: "Architecture" },
  { id: "included", label: "What is included" },
  { id: "quick-start", label: "Quick start" },
  { id: "next-steps", label: "Next steps" },
]

const QUICK_START_CODE = `import { Editor } from "@/registry/editor"

export function ArticleEditor() {
  return (
    <Editor
      variant="default"
      placeholder="Write your article..."
      onChange={(data) => {
        console.log(data.markdown)
        console.log(data.json)
      }}
    />
  )
}`

const INCLUDED_FEATURES: ReadonlyArray<{ title: string; detail: string }> = [
  {
    title: "Rich text & Markdown",
    detail:
      "Headings, lists, quotes, links, Markdown shortcuts, and Markdown paste conversion.",
  },
  {
    title: "Shiki code blocks",
    detail:
      "Syntax-highlighted code blocks with language selection and collapsible block support.",
  },
  {
    title: "Draggable blocks",
    detail:
      "Left-gutter drag handle and drop-target indicator for reordering top-level blocks.",
  },
  {
    title: "Custom media & layout nodes",
    detail:
      "Image, Video, Embed (YouTube, Figma, X), Collapsible details, Multi-column Layout, and Showcase nodes.",
  },
  {
    title: "Status bar & output inspector",
    detail:
      "Live word/character counts, optional save trigger, and built-in JSON/HTML/Markdown inspection.",
  },
  {
    title: "Host-app adapters",
    detail:
      "Inject your own upload handler (onUploadImage) and media library picker (renderMediaPicker) without editing core nodes.",
  },
]

function DocsIntroductionPage() {
  return (
    <DocsPageLayout
      title="Introduction"
      description="A composable Lexical rich text editor distributed as a shadcn registry block—copy the source into your app and own every node, plugin, and style."
      toc={TOC}
    >
      <DocsSection id="architecture">
        <DocsHeading>Architecture</DocsHeading>
        <p className="mt-3">
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            byphongphan-editor
          </code>{" "}
          is built on <strong className="font-medium text-foreground">Lexical 0.54</strong>,{" "}
          <strong className="font-medium text-foreground">Base UI</strong>,{" "}
          <strong className="font-medium text-foreground">Tailwind CSS v4</strong>, and{" "}
          <strong className="font-medium text-foreground">Shiki</strong>. Rather than shipping a black-box npm package, the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            shadcn
          </code>{" "}
          CLI copies the editor source directly into your project so you can
          inspect, extend, or trim any plugin.
        </p>
        <p className="mt-3">
          All editor internals live under{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            src/registry/editor/
          </code>
          , with a single typed entry point exporting{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            Editor
          </code>{" "}
          and its TypeScript interfaces.
        </p>
      </DocsSection>

      <DocsSection id="included">
        <DocsHeading>What is included</DocsHeading>
        <ul className="mt-4 divide-y divide-border/70 rounded-lg border border-border">
          {INCLUDED_FEATURES.map((item) => (
            <li key={item.title} className="px-4 py-3">
              <p className="font-medium text-foreground">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/75">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection id="quick-start">
        <DocsHeading>Quick start</DocsHeading>
        <p className="mt-3">
          After installing the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            editor
          </code>{" "}
          block, render{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            &lt;Editor /&gt;
          </code>{" "}
          inside a client boundary:
        </p>
        <CodeBlock
          filename="src/components/article-editor.tsx"
          language="tsx"
          code={QUICK_START_CODE}
        />
      </DocsSection>

      <DocsSection id="next-steps">
        <DocsHeading>Next steps</DocsHeading>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            to="/docs/installation"
            className="group rounded-lg border border-border p-4 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Installation</span>
              <ArrowRight className="size-3.5 text-foreground/65 transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">
              Add the registry block and configure Tailwind &amp; SSR.
            </p>
          </Link>

          <Link
            to="/docs/api"
            className="group rounded-lg border border-border p-4 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">API Reference</span>
              <ArrowRight className="size-3.5 text-foreground/65 transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">
              Explore EditorProps, EditorFeatures, and EditorChangeData.
            </p>
          </Link>

          <a
            href="/#live-editor"
            className="group rounded-lg border border-border p-4 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Playground</span>
              <ArrowRight className="size-3.5 text-foreground/65 transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">
              Try editor presets, custom nodes, and plugins interactively.
            </p>
          </a>
        </div>
      </DocsSection>
    </DocsPageLayout>
  )
}
