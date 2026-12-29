# byphongphan Editor

A composable Lexical rich text editor distributed as a shadcn registry block—copy the source into your app and customize every node, plugin, toolbar, and media adapter.

[Live Playground](https://editor.byphongphan.com) · [Documentation](https://editor.byphongphan.com/docs)

## Installation

```bash
pnpm dlx shadcn@latest add https://editor.byphongphan.com/r/editor.json
```

## Usage

```tsx
"use client"

import { Editor, type EditorChangeData } from "@/registry/editor"

export function ArticleEditor() {
  const handleChange = (data: EditorChangeData) => {
    console.log({
      json: data.json,
      html: data.html,
      markdown: data.markdown,
      isEmpty: data.isEmpty,
    })
  }

  return (
    <Editor
      variant="default"
      minHeight={360}
      placeholder="Start writing..."
      onChange={handleChange}
    />
  )
}
```

## Variants

| Variant | Best for |
| --- | --- |
| `default` | Full-featured document editing with top toolbar, status bar, and action dock |
| `basic` | Compact editor for comments, notes, and simple forms |
| `frameless` | Notion-style borderless canvas driven by `/` slash commands and floating selection toolbar |
| `mobile` | Touch-friendly layout with a bottom toolbar dock |

## Documentation

- [Introduction](https://editor.byphongphan.com/docs)
- [Installation](https://editor.byphongphan.com/docs/installation)
- [API Reference](https://editor.byphongphan.com/docs/api)
- [Adapters & Media](https://editor.byphongphan.com/docs/adapters)
- [Custom Nodes & Styling](https://editor.byphongphan.com/docs/customization)

## License

[MIT](./LICENSE.md)
