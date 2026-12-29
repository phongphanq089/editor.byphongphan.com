import { createFileRoute } from "@tanstack/react-router"

import { CodeBlock } from "@/components/docs/code-block"
import type { TocItem } from "@/components/docs/docs-nav"
import {
  DocsHeading,
  DocsPageLayout,
  DocsSection,
} from "@/components/docs/docs-page-layout"

export const Route = createFileRoute("/docs/customization")({
  component: DocsCustomizationPage,
})

const TOC: ReadonlyArray<TocItem> = [
  { id: "custom-nodes", label: "Built-in custom nodes" },
  { id: "register-node", label: "Registering a new node" },
  { id: "styling-tokens", label: "Styling & theme tokens" },
]

const CUSTOM_NODES = [
  {
    node: "ImageNode",
    file: "nodes/image-node.tsx",
    purpose: "Responsive images with alt text, width, and upload metadata.",
  },
  {
    node: "VideoNode",
    file: "nodes/video-node.tsx",
    purpose: "HTML5 video blocks with URL or media picker source.",
  },
  {
    node: "EmbedNode",
    file: "nodes/embed-node.tsx",
    purpose: "Normalized embeds for YouTube, Figma, and X (Twitter).",
  },
  {
    node: "CollapsibleContainerNode / Title / Content",
    file: "nodes/collapsible-node.ts",
    purpose: "Interactive accordion/toggle sections inside the document.",
  },
  {
    node: "LayoutContainerNode / LayoutItemNode",
    file: "nodes/layout-node.ts",
    purpose: "Multi-column grid layouts that collapse to 1 column on mobile.",
  },
  {
    node: "ShowcaseNode",
    file: "nodes/showcase-node.tsx",
    purpose: "Interactive demo cards defined in core/showcase-demos.ts.",
  },
]

const REGISTER_NODE_CODE = `// src/registry/editor/core/nodes.ts
import { CalloutNode } from "../nodes/callout-node"

export const BASIC_EDITOR_NODES: ReadonlyArray<Klass<LexicalNode>> = [
  // ...built-in Lexical nodes
  ImageNode,
  VideoNode,
  EmbedNode,
  // Register your custom node here:
  CalloutNode,
]`

const THEME_FILES_CODE = `src/registry/editor/
├── core/
│   ├── nodes.ts          # BASIC_EDITOR_NODES registry
│   └── theme.ts          # Lexical className mapping
└── styles/
    └── lexical-editor.css # ContentEditable, code gutter, drag handle CSS`

function DocsCustomizationPage() {
  return (
    <DocsPageLayout
      title="Custom Nodes & Styling"
      description="Extend Lexical with custom nodes in BASIC_EDITOR_NODES and tailor visual styling through theme.ts and CSS tokens."
      toc={TOC}
    >
      <DocsSection id="custom-nodes">
        <DocsHeading>Built-in custom nodes</DocsHeading>
        <p className="mt-3">
          In addition to standard Lexical nodes (headings, quotes, lists, Shiki
          code blocks, links, horizontal rules),{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            BASIC_EDITOR_NODES
          </code>{" "}
          registers these custom nodes:
        </p>

        <div className="my-5 overflow-x-auto rounded-lg border border-border">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3.5 py-2.5 font-mono text-xs font-medium text-foreground/75">
                  Node
                </th>
                <th className="px-3.5 py-2.5 font-mono text-xs font-medium text-foreground/75">
                  Source
                </th>
                <th className="px-3.5 py-2.5 font-mono text-xs font-medium text-foreground/75">
                  Purpose
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {CUSTOM_NODES.map((item) => (
                <tr key={item.node} className="align-top">
                  <td className="px-3.5 py-3 font-mono text-[13px] font-medium whitespace-nowrap text-foreground">
                    {item.node}
                  </td>
                  <td className="px-3.5 py-3 font-mono text-[13px] whitespace-nowrap text-foreground/75">
                    {item.file}
                  </td>
                  <td className="min-w-48 px-3.5 py-3 text-sm leading-6 text-foreground/85">
                    {item.purpose}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocsSection>

      <DocsSection id="register-node">
        <DocsHeading>Registering a new node</DocsHeading>
        <p className="mt-3">
          Every custom Lexical node used by plugins or Markdown transformers
          must be added to{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            BASIC_EDITOR_NODES
          </code>{" "}
          in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            src/registry/editor/core/nodes.ts
          </code>
          . If you remove a node you do not need, remove it from both{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            nodes.ts
          </code>{" "}
          and its toolbar insert action.
        </p>
        <CodeBlock
          filename="src/registry/editor/core/nodes.ts"
          language="ts"
          code={REGISTER_NODE_CODE}
        />
      </DocsSection>

      <DocsSection id="styling-tokens">
        <DocsHeading>Styling &amp; theme tokens</DocsHeading>
        <p className="mt-3">
          Editor appearance is split cleanly between Tailwind utility classes
          mapped in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            core/theme.ts
          </code>{" "}
          and structural rules (contentEditable padding, code block line-number
          gutters, checkbox lists, and draggable block handles) in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            styles/lexical-editor.css
          </code>
          .
        </p>
        <CodeBlock
          filename="Editor styling structure"
          language="text"
          code={THEME_FILES_CODE}
        />
        <p className="mt-3">
          Both files consume semantic CSS variables (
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
          ,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            --ring
          </code>
          ) so light and dark themes stay synchronized automatically.
        </p>
      </DocsSection>
    </DocsPageLayout>
  )
}
