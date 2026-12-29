import { Editor } from "@/registry/editor"

const FRAMELESS_SAMPLE_MD = `### Frameless Writing Surface

\`variant="frameless"\` removes the outer card border and toolbar so content blends directly into your layout.

> Drag blocks using the left handle or type Markdown shortcuts.`

export function FramelessEditorDemo() {
  return (
    <Editor
      variant="frameless"
      minHeight={220}
      defaultValue={FRAMELESS_SAMPLE_MD}
    />
  )
}
