import { Editor } from "@/registry/editor"

const MARKDOWN_ONLY_SAMPLE_MD = `### Minimal Markdown Canvas

Disable the toolbar, status bar, and drag handles for a pure keyboard-first writing box.

- Type \`# \` for headings or \`- \` for lists
- Wrap text in \`**bold**\` or \`\` \`code\` \`\``

export function MarkdownOnlyEditorDemo() {
  return (
    <Editor
      minHeight={220}
      features={{
        toolbar: false,
        statusBar: false,
        draggableBlock: false,
      }}
      defaultValue={MARKDOWN_ONLY_SAMPLE_MD}
      className="rounded-xl border-0"
    />
  )
}
