# ENGINEERING.md

Technical and architectural conventions for **editor.byphongphan.com** (`editor-byphongphan-registry`). Pair with [AGENTS.md](../AGENTS.md) and [DESIGN.md](DESIGN.md).

## 1. Architecture & Layer Ownership

Place code in the layer that owns it:

| Directory                        | Responsibility                                                                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `src/routes/`                    | TanStack Router file routes: `__root.tsx`, `/` (landing + live demo), `/docs`, `/registry`                      |
| `src/components/`                | Site-level chrome (`site-header.tsx`, `site-footer.tsx`), `theme-provider.tsx`, and `gradient-ascii.tsx`        |
| `src/components/ui/`             | Shared shadcn / Base UI primitives (`button`, `dialog`, `menu`, `popover`, `tabs`, `tooltip`, ...)              |
| `src/lib/`                       | Minimal site-wide utilities (`utils.ts` exporting `cn`)                                                         |
| `src/registry/editor/`           | Self-contained Lexical rich text editor block distributed via `shadcn build`                                    |
| `src/styles.css`                 | Global Tailwind v4 import, `@custom-variant dark`, CSS color/radius tokens, and base layer rules                |
| `public/r/`                      | Generated shadcn registry JSON artifacts (output of `pnpm registry:build`)                                      |
| `registry.json`                  | Registry manifest defining `byphongphan-editor` items, dependencies, and `registryDependencies`                 |

Inside `src/registry/editor/`:

| Subdirectory  | Responsibility                                                                                     |
| ------------- | -------------------------------------------------------------------------------------------------- |
| `components/` | Editor dialogs (`insert-*-dialog.tsx`), `editor-status-bar.tsx`, `editor-output-inspector-dialog.tsx`, `text-color-picker.tsx`, `block-breakout-button.tsx` |
| `context/`    | `editor-adapter-context.tsx` — host-app hooks for image upload and custom media pickers            |
| `core/`       | `nodes.ts` (`BASIC_EDITOR_NODES`), `theme.ts` (Lexical class map), `showcase-demos.ts`             |
| `nodes/`      | Custom Lexical nodes: `collapsible-node.ts`, `embed-node.tsx`, `image-node.tsx`, `layout-node.ts`, `showcase-node.tsx`, `video-node.tsx` |
| `plugins/`    | Lexical plugins (toolbar, drag-and-drop block handle, code highlight, code collapse, block breakout, markdown paste, editor bridge) |
| `styles/`     | `lexical-editor.css` — contenteditable, checkbox, code gutter/collapse, and draggable handle CSS   |
| `ui/`         | Editor-local primitives (`toolbar.tsx`, `toolbar-tooltip-button.tsx`, `file-upload.tsx`) and barrel re-exports (`index.ts`) |
| `utils/`      | Pure helpers: `cn.ts`, `embed.ts`, `export.ts`, `serialize.ts`                                     |

Dependency rules:

- Routes (`src/routes/`) compose site components (`src/components/`) and the public editor entry (`@/registry/editor`).
- `src/registry/editor/` must stay clean and portable so consumers can install it via the shadcn CLI. Any external UI primitive imported from `@/components/ui/*` must be declared in `registry.json`'s `registryDependencies`.
- `src/components/ui/` must remain domain-agnostic — do not import from `src/registry/` or `src/routes/`.

## 2. TypeScript

- Strict compliance with `tsconfig.json` (`strict: true`, `isolatedModules: true`, `verbatimModuleSyntax: true`, `noEmit: true`) — run `pnpm typecheck` to verify.
- Use `import type` / `export type` for type-only imports and exports (required by `verbatimModuleSyntax`).
- Avoid `any` and `as any`; use `unknown` for untrusted external data (e.g., parsed JSON state) and narrow safely.
- Do not use `React.FC` or `React.FunctionComponent`. Use named functions with explicit props:

```tsx
type ExampleProps = {
  title: string
}

export function Example({ title }: ExampleProps) {
  return <div>{title}</div>
}
```

- Path alias `@/*` maps to `./src/*`.

## 3. React, SSR & State

- Prefer the smallest state scope: local component state → editor context → site `ThemeProvider`.
- **No derived state in `useEffect`:** Compute derived values during render (or `useMemo` only when genuinely expensive). Never mirror props into state.
- Keep `useEffect` dependency arrays accurate and complete.
- Hoist static arrays, constants, and configs outside component bodies when they do not depend on props or state.
- **TanStack Start SSR safety:** Guard browser-only APIs (`window`, `document`, `navigator.clipboard`, `localStorage`, WebGL) inside effects, event handlers, or `<ClientOnly>`. Preserve `suppressHydrationWarning` on `<html>` where `THEME_INIT_SCRIPT` runs before hydration.

## 4. Lexical Editor & Registry Conventions

- **Register every custom node:** All built-in and custom Lexical nodes used by plugins or markdown shortcuts must be listed in `BASIC_EDITOR_NODES` in [src/registry/editor/core/nodes.ts](../src/registry/editor/core/nodes.ts).
- **Use the adapter context for host integrations:** Pass `onUploadImage` and `renderMediaPicker` through `EditorProps` / `editor-adapter-context.tsx` instead of hardcoding backend upload endpoints or CMS APIs inside the editor.
- **Keep the public contract typed:** `Editor`, `EditorProps`, `EditorVariant`, `EditorFeatures`, and `EditorChangeData` are defined in `src/registry/editor/type.ts` and exported from `src/registry/editor/index.ts`.
- **Serialization & exports:** Reuse helpers in `src/registry/editor/utils/` (`serialize.ts`, `export.ts`, `embed.ts`) for JSON, HTML, Markdown, plain text, and embed URL normalization.
- **Keep `registry.json` in sync:** When adding/removing npm dependencies, shadcn UI primitives, or registry items, update [registry.json](../registry.json) and rebuild with `pnpm registry:build`.

## 5. Error Handling

- Handle expected browser failures gracefully (e.g., `clipboard.writeText` or `localStorage` access blocked in restricted contexts) with clean fallbacks rather than unhandled rejections.
- Provide clear user-facing feedback for invalid inputs in editor dialogs (e.g., unsupported embed URLs, invalid image/video uploads).
- Do not silently swallow unexpected errors with empty `catch` blocks unless intentionally guarding a non-critical browser API.

## 6. Generated Files

Do not manually edit generated artifacts:

- `public/r/` — generated by `pnpm registry:build` (`shadcn build`)
- `src/routeTree.gen.ts` — generated by TanStack Router / Vite plugin

Edit the source files and re-run the generator/build when needed.

## 7. Security & Verification

- **Security:** Never expose secrets or tokens in client code. Validate and sanitize external URLs (embeds, links, image/video sources) before rendering.
- **Verification:** Because `package.json` currently defines `typecheck`, `build`, and `registry:build` (no linter or test runner yet), verify changes proportionally with:
  - `pnpm typecheck` for TypeScript/React edits
  - `pnpm build` for route, CSS, or bundling changes
  - `pnpm registry:build` for `registry.json` or registry packaging changes
- **Comments & Naming:** Write all code, comments, types, filenames, and commit messages in English. Comments should explain **why**, not restate **what**.
