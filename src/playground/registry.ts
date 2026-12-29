import { BasicEditorDemo } from "./demos/basic-editor-demo"
import { ChecklistDemo } from "./demos/checklist-demo"
import { CodeBlockDemo } from "./demos/code-block-demo"
import { CollapsibleDemo } from "./demos/collapsible-demo"
import { DraggableBlocksDemo } from "./demos/draggable-blocks-demo"
import { FramelessEditorDemo } from "./demos/frameless-editor-demo"
import { ImageNodeDemo } from "./demos/image-node-demo"
import { LayoutColumnsDemo } from "./demos/layout-columns-demo"
import { MarkdownOnlyEditorDemo } from "./demos/markdown-only-editor-demo"
import { ReadOnlyEditorDemo } from "./demos/readonly-editor-demo"
import type {
  PlaygroundCategory,
  PlaygroundDemoItem,
  PlaygroundSourceFile,
} from "./types"

const rawDemoModules = import.meta.glob<string>("./demos/**/*.{ts,tsx}", {
  query: "?raw",
  import: "default",
})

const rawEditorModules = import.meta.glob<string>(
  "../registry/editor/**/*.{ts,tsx}",
  {
    query: "?raw",
    import: "default",
  }
)

const RAW_LOADERS_BY_PATH = new Map<string, () => Promise<string>>()
const RAW_SOURCE_CACHE = new Map<string, string>()

for (const [filePath, loader] of Object.entries(rawDemoModules)) {
  const normalized = filePath.replace(/^\.\//, "")
  RAW_LOADERS_BY_PATH.set(normalized, loader)
}

for (const [filePath, loader] of Object.entries(rawEditorModules)) {
  const marker = filePath.indexOf("/registry/")
  if (marker === -1) continue
  const relative = filePath.slice(marker + "/registry/".length)
  RAW_LOADERS_BY_PATH.set(relative, loader)
}

function inferLanguage(path: string): string {
  if (path.endsWith(".tsx")) return "tsx"
  if (path.endsWith(".ts")) return "ts"
  if (path.endsWith(".css")) return "css"
  return "tsx"
}

async function getRawSource(path: string): Promise<string> {
  const cached = RAW_SOURCE_CACHE.get(path)
  if (cached !== undefined) return cached

  const loader = RAW_LOADERS_BY_PATH.get(path)
  if (!loader) {
    return `// Source for "${path}" is not available.\n`
  }

  const code = await loader()
  RAW_SOURCE_CACHE.set(path, code)
  return code
}

const DEFAULT_EDITOR_SOURCE_FILES = [
  "editor/editor.tsx",
  "editor/core/theme.ts",
  "editor/plugins/content-editable.tsx",
] as const

export const PLAYGROUND_CATEGORIES: ReadonlyArray<{
  id: "all" | PlaygroundCategory
  label: string
}> = [
  { id: "all", label: "All" },
  { id: "presets", label: "Presets" },
  { id: "nodes", label: "Nodes" },
  { id: "plugins", label: "Plugins" },
]

export const PLAYGROUND_DEMOS: ReadonlyArray<PlaygroundDemoItem> = [
  {
    id: "basic",
    category: "presets",
    title: "Basic Variant",
    description:
      "Compact editor with formatting toolbar and no status bar, suited for comments and form fields.",
    footer: 'variant="basic"',
    panelClassName: "p-0",
    demoFile: "demos/basic-editor-demo.tsx",
    component: BasicEditorDemo,
  },
  {
    id: "frameless",
    category: "presets",
    title: "Frameless Canvas",
    description:
      "Borderless writing surface without card chrome, driven by Markdown shortcuts and block drag handles.",
    footer: 'variant="frameless"',
    panelClassName: "p-2",
    demoFile: "demos/frameless-editor-demo.tsx",
    component: FramelessEditorDemo,
  },
  {
    id: "readonly",
    category: "presets",
    title: "Read-Only Mode",
    description:
      "Render stored Lexical JSON or Markdown with editing controls and drag handles disabled.",
    footer: "readOnly={true}",
    panelClassName: "p-0",
    demoFile: "demos/readonly-editor-demo.tsx",
    component: ReadOnlyEditorDemo,
  },
  {
    id: "markdown-only",
    category: "presets",
    title: "Markdown-Only",
    description:
      "Keyboard-first writing input with toolbar, status bar, and drag handles disabled.",
    footer: "toolbar={false} statusBar={false} draggableBlock={false}",
    panelClassName: "p-0",
    demoFile: "demos/markdown-only-editor-demo.tsx",
    component: MarkdownOnlyEditorDemo,
  },
  {
    id: "code-block",
    category: "nodes",
    title: "Code Block (Shiki)",
    description:
      "Syntax-highlighted code block with line-number gutters, language switcher, and auto-collapse.",
    footer: "CodeNode + CodeHighlightPlugin",
    panelClassName: "p-0",
    demoFile: "demos/code-block-demo.tsx",
    sourceFiles: [
      "editor/plugins/code-highlight-plugin.tsx",
      "editor/plugins/code-collapse-plugin.tsx",
      "editor/plugins/toolbar/code-language-controls.tsx",
    ],
    component: CodeBlockDemo,
  },
  {
    id: "checklist",
    category: "nodes",
    title: "Interactive Checklist",
    description:
      "Task list items styled via core/theme.ts with click-to-toggle checkboxes and block type switcher.",
    footer: "ListNode + CheckListPlugin",
    panelClassName: "p-0",
    demoFile: "demos/checklist-demo.tsx",
    sourceFiles: [
      "editor/core/theme.ts",
      "editor/plugins/toolbar/block-type-controls.tsx",
    ],
    component: ChecklistDemo,
  },
  {
    id: "collapsible",
    category: "nodes",
    title: "Collapsible Toggle",
    description:
      "Native <details> disclosure container with editable summary title and Ctrl/Cmd+Enter breakout.",
    footer: "CollapsibleContainerNode",
    panelClassName: "p-2",
    demoFile: "demos/collapsible-demo.tsx",
    sourceFiles: [
      "editor/nodes/collapsible-node.ts",
      "editor/plugins/block-breakout-plugin.tsx",
    ],
    component: CollapsibleDemo,
  },
  {
    id: "layout-columns",
    category: "nodes",
    title: "Multi-Column Layout",
    description:
      "Responsive CSS Grid columns that collapse cleanly to a single column on small viewports.",
    footer: "LayoutContainerNode + LayoutItemNode",
    panelClassName: "p-2",
    demoFile: "demos/layout-columns-demo.tsx",
    sourceFiles: [
      "editor/nodes/layout-node.ts",
      "editor/plugins/block-breakout-plugin.tsx",
    ],
    component: LayoutColumnsDemo,
  },
  {
    id: "draggable-blocks",
    category: "plugins",
    title: "Draggable Block Handles",
    description:
      "Gutter drag-and-drop reordering, quick + insert, duplicate, move, and turn-into block menu.",
    footer: "DraggableBlockPlugin",
    panelClassName: "p-2",
    demoFile: "demos/draggable-blocks-demo.tsx",
    sourceFiles: [
      "editor/plugins/draggable-block-plugin.tsx",
      "editor/plugins/content-editable.tsx",
    ],
    component: DraggableBlocksDemo,
  },
  {
    id: "image-node",
    category: "plugins",
    title: "Image Decorator Node",
    description:
      "Inline image block with alignment, width presets, caption, and hover edit/delete controls.",
    footer: "ImageNode + InsertImageDialog",
    panelClassName: "p-2",
    demoFile: "demos/image-node-demo.tsx",
    sourceFiles: [
      "editor/nodes/image-node.tsx",
      "editor/components/insert-image-dialog.tsx",
    ],
    component: ImageNodeDemo,
  },
]

export async function loadDemoSourceFiles(
  demo: PlaygroundDemoItem
): Promise<PlaygroundSourceFile[]> {
  const paths = [
    demo.demoFile,
    ...(demo.sourceFiles ?? DEFAULT_EDITOR_SOURCE_FILES),
  ]

  return Promise.all(
    paths.map(async (path) => ({
      path,
      language: inferLanguage(path),
      code: await getRawSource(path),
    }))
  )
}
