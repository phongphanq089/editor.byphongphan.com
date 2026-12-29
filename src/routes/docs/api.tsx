import { createFileRoute } from "@tanstack/react-router"

import { ApiTable, type ApiTableRow } from "@/components/docs/api-table"
import { CodeBlock } from "@/components/docs/code-block"
import type { TocItem } from "@/components/docs/docs-nav"
import {
  DocsHeading,
  DocsPageLayout,
  DocsSection,
} from "@/components/docs/docs-page-layout"

export const Route = createFileRoute("/docs/api")({
  component: DocsApiPage,
})

const TOC: ReadonlyArray<TocItem> = [
  { id: "editor-props", label: "EditorProps" },
  { id: "editor-features", label: "EditorFeatures" },
  { id: "value-reset", label: "Value & resetting state" },
  { id: "editor-change-data", label: "EditorChangeData" },
]

const EDITOR_PROPS_ROWS: ReadonlyArray<ApiTableRow> = [
  {
    name: "variant",
    type: '"default" | "basic" | "frameless" | "mobile"',
    defaultValue: '"default"',
    description:
      "Controls default chrome, toolbar visibility, and status bar visibility.",
  },
  {
    name: "value",
    type: "string",
    description:
      "Initial Lexical JSON string or Markdown content (used as fallback if defaultValue is omitted).",
  },
  {
    name: "defaultValue",
    type: "string",
    description:
      "Uncontrolled initial value in Lexical JSON or Markdown format.",
  },
  {
    name: "onChange",
    type: "(data: EditorChangeData) => void",
    description: "Fires whenever editor content changes.",
  },
  {
    name: "onReady",
    type: "(data: EditorChangeData) => void",
    description:
      "Fires once the editor mounts and resolves its initial serialized state.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: '"Start writing..."',
    description: "Placeholder text shown when the editor is empty.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description:
      "Disables editing, hides the toolbar, and disables the draggable block handle.",
  },
  {
    name: "autoFocus",
    type: "boolean",
    defaultValue: "false",
    description: "Focuses the editor contentEditable element on mount.",
  },
  {
    name: "features",
    type: "EditorFeatures",
    description: "Per-feature boolean overrides for toolbar, status bar, and plugins.",
  },
  {
    name: "onUploadImage",
    type: "EditorUploadImageFn",
    description:
      "Async upload adapter invoked when inserting or pasting local images.",
  },
  {
    name: "renderMediaPicker",
    type: "EditorMediaPickerRenderer",
    description:
      "Custom modal/drawer renderer for picking existing media assets.",
  },
  {
    name: "documentId",
    type: "string | number",
    description: "Optional document identifier displayed in the footer status bar.",
  },
  {
    name: "onSave",
    type: "(data: EditorChangeData | null) => void",
    description: "Quick-save callback triggered from the footer status bar.",
  },
  {
    name: "onShare",
    type: "(data: EditorChangeData | null) => void",
    description: "Optional share callback declared on EditorProps.",
    status: "reserved",
  },
  {
    name: "className",
    type: "string",
    description: "Additional classes applied to the outer editor container.",
  },
  {
    name: "contentClassName",
    type: "string",
    description: "Additional classes applied to the Lexical ContentEditable.",
  },
  {
    name: "minHeight",
    type: "string | number",
    defaultValue: "320",
    description:
      "Minimum height of the editable canvas (numbers are converted to px).",
  },
  {
    name: "namespace",
    type: "string",
    defaultValue: '"byphongphan-editor"',
    description: "Lexical composer namespace identifier.",
  },
  {
    name: "header",
    type: "React.ReactNode",
    description:
      "Optional header node rendered inside the scrollable canvas above ContentEditable.",
  },
]

const ACTIVE_FEATURES_ROWS: ReadonlyArray<ApiTableRow> = [
  {
    name: "toolbar",
    type: "boolean",
    defaultValue: 'variant === "default" | "basic"',
    description: "Shows or hides the top formatting toolbar.",
  },
  {
    name: "statusBar",
    type: "boolean",
    defaultValue: 'variant === "default"',
    description: "Shows or hides the bottom status bar and output inspector.",
  },
  {
    name: "history",
    type: "boolean",
    defaultValue: "true",
    description: "Enables undo/redo history plugin.",
  },
  {
    name: "markdown",
    type: "boolean",
    defaultValue: "true",
    description: "Enables Markdown shortcuts (#, **, `) and Markdown paste.",
  },
  {
    name: "autoFocus",
    type: "boolean",
    defaultValue: "false",
    description: "Overrides the top-level autoFocus prop.",
  },
  {
    name: "draggableBlock",
    type: "boolean",
    defaultValue: "true",
    description: "Enables the left-gutter block drag handle when not readOnly.",
  },
]

const RESERVED_FEATURES_ROWS: ReadonlyArray<ApiTableRow> = [
  {
    name: "floatingToolbar",
    type: "boolean",
    description: "Floating bubble menu on text selection.",
    status: "reserved",
  },
  {
    name: "slashCommand",
    type: "boolean",
    description: "Slash (/) block command picker.",
    status: "reserved",
  },
  {
    name: "tables",
    type: "boolean",
    description: "Table editing support.",
    status: "reserved",
  },
  {
    name: "autoLink",
    type: "boolean",
    description: "Automatic URL and email link detection.",
    status: "reserved",
  },
  {
    name: "floatingLinkEditor",
    type: "boolean",
    description: "Floating link editor popover on clicked links.",
    status: "reserved",
  },
  {
    name: "codeActionMenu",
    type: "boolean",
    description: "Copy code and language switcher overlay on code blocks.",
    status: "reserved",
  },
  {
    name: "collapsible / layout / equations / poll / excalidraw / sticky",
    type: "boolean",
    description:
      "Additional feature flags typed in EditorFeatures for upcoming modular plugins.",
    status: "reserved",
  },
]

const KEY_RESET_CODE = `// Lexical reads initialConfig.editorState once on mount.
// Pass a new \`key\` when switching documents to re-initialize cleanly.
<Editor
  key={document.id}
  defaultValue={document.contentJsonOrMarkdown}
  onChange={(data) => saveDraft(document.id, data.json)}
/>`

const CHANGE_DATA_INTERFACE = `export interface EditorChangeData {
  /** Serialized Lexical JSON state string - ideal for database storage and restoring */
  json: string
  /** Parsed JSON state object */
  state: Record<string, unknown>
  /** Exported HTML string */
  html: string
  /** Exported Markdown string */
  markdown: string
  /** Plain text content */
  text: string
  /** Boolean indicating whether the editor has any meaningful content */
  isEmpty: boolean
}`

function DocsApiPage() {
  return (
    <DocsPageLayout
      title="API Reference"
      description="Complete TypeScript contract exported from src/registry/editor/type.ts."
      toc={TOC}
    >
      <DocsSection id="editor-props">
        <DocsHeading>EditorProps</DocsHeading>
        <p className="mt-3">
          All props accepted by{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            &lt;Editor /&gt;
          </code>
          :
        </p>
        <ApiTable rows={EDITOR_PROPS_ROWS} />
      </DocsSection>

      <DocsSection id="editor-features">
        <DocsHeading>EditorFeatures</DocsHeading>
        <p className="mt-3">
          Pass a partial{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            features
          </code>{" "}
          object to customize active editor capabilities. The 6 flags below are
          wired directly in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            editor.tsx
          </code>
          :
        </p>
        <ApiTable rows={ACTIVE_FEATURES_ROWS} />

        <p className="mt-4">
          The following flags are declared in{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            EditorFeatures
          </code>{" "}
          for forward compatibility and do not currently toggle plugins on
          their own:
        </p>
        <ApiTable rows={RESERVED_FEATURES_ROWS} />
      </DocsSection>

      <DocsSection id="value-reset">
        <DocsHeading>Value &amp; resetting state</DocsHeading>
        <p className="mt-3">
          Both{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            value
          </code>{" "}
          and{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            defaultValue
          </code>{" "}
          accept either a serialized Lexical JSON string or raw Markdown.
          Because{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            LexicalComposer
          </code>{" "}
          reads{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            initialConfig
          </code>{" "}
          only once on mount, pass a new{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            key
          </code>{" "}
          prop whenever you load a different document.
        </p>
        <CodeBlock
          filename="Switching documents"
          language="tsx"
          code={KEY_RESET_CODE}
        />
      </DocsSection>

      <DocsSection id="editor-change-data">
        <DocsHeading>EditorChangeData</DocsHeading>
        <p className="mt-3">
          Payload passed to{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onChange
          </code>
          ,{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onReady
          </code>
          , and{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            onSave
          </code>
          :
        </p>
        <CodeBlock
          filename="src/registry/editor/type.ts"
          language="ts"
          code={CHANGE_DATA_INTERFACE}
        />
      </DocsSection>
    </DocsPageLayout>
  )
}
