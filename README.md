# editor.byphongphan.com

Modular Lexical rich text editor and shadcn-compatible UI registry built with TanStack Start, React 19, Tailwind CSS v4, and Base UI.

**Live:** [editor.byphongphan.com](https://editor.byphongphan.com)

---

## Install via shadcn CLI

```bash
pnpm dlx shadcn@latest add https://editor.byphongphan.com/r/editor.json
```

Copy the full editor source directly into your codebase and customize every node, plugin, toolbar control, and upload adapter.

## Key Features

- **Custom Lexical Nodes:** `ImageNode`, `VideoNode`, `EmbedNode` (YouTube, Vimeo, Figma, CodePen), `LayoutNode`, `CollapsibleNode`, and `ShowcaseNode`.
- **Shiki Code Highlighting:** Syntax-highlighted code blocks with lazy-loaded languages, line gutters, and collapsible long blocks.
- **Multi-Format Output:** Typed `onChange` and `onReady` snapshots exporting Lexical `JSON`, `HTML`, `Markdown`, and plain `Text`.
- **Accessible Toolbar & Plugins:** Built on `@base-ui/react` primitives with draggable block handles, block breakout controls, and Markdown paste.
- **Adapter-Ready & Variants:** Pass custom `onUploadImage` and `renderMediaPicker` props; choose from `default`, `basic`, `frameless`, or `mobile` variants.

## Local Development

```bash
# Install dependencies
pnpm install

# Start dev server (http://localhost:3000)
pnpm dev

# Typecheck
pnpm typecheck

# Production build
pnpm build

# Rebuild shadcn registry JSON into public/r/
pnpm registry:build
```

## Repository Structure

```text
src/
├── routes/              # TanStack Router routes (/, /docs, /registry, __root.tsx)
├── components/          # Site chrome, theme provider, LaserFlow, EditorBentoGrid, UI primitives
└── registry/editor/     # Self-contained Lexical editor block (nodes, plugins, context, utils, ui)
public/r/                # Generated registry output from pnpm registry:build
registry.json            # shadcn registry manifest (byphongphan-editor)
docs/                    # DESIGN.md & ENGINEERING.md
```

## Contributing & Security

- [Contributing Guide](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Security Policy](./SECURITY.md)
- [MIT License](./LICENSE.md)
