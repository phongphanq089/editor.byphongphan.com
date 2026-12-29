import { Editor } from "@/registry/editor"

const BASIC_SAMPLE_MD = `### Comment or Form Field

Use \`variant="basic"\` when you want a compact toolbar without the bottom status bar.

- Supports **bold**, *italic*, \`inline code\`, and lists`

export function BasicEditorDemo() {
  return (
    <Editor
      variant="basic"
      minHeight={220}
      defaultValue={BASIC_SAMPLE_MD}
      className="rounded-xl border-0"
    />
  )
}
