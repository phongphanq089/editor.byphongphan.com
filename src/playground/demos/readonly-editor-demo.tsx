import { Editor } from "@/registry/editor"

const READONLY_SAMPLE_MD = `### Published Article Preview

Pass \`readOnly\` to render stored Lexical JSON or Markdown with editing controls and drag handles disabled.

1. Clean typography mapped via \`core/theme.ts\`
2. Syntax-highlighted code blocks and responsive media`

export function ReadOnlyEditorDemo() {
  return (
    <Editor
      readOnly
      minHeight={220}
      defaultValue={READONLY_SAMPLE_MD}
      className="rounded-xl border-0"
    />
  )
}
