# AGENTS.md

Guidelines for AI coding agents working on **editor.byphongphan.com** (`editor-byphongphan-registry`) — a TanStack Start showcase site and shadcn-compatible UI registry for the modular Lexical rich text editor (`byphongphan-editor`).

## Project Stack

- **Framework:** TanStack Start + TanStack Router + React 19
- **Language:** TypeScript (strict, `verbatimModuleSyntax: true`)
- **Package manager:** `pnpm`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Base UI (`@base-ui/react`) + shadcn (`new-york`, CSS variables in `src/styles.css`)
- **Editor:** Lexical `0.54` (`lexical`, `@lexical/*` — rich text, code + Shiki, HTML, Markdown, link, list, selection, utils)
- **Icons & Utilities:** `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`
- **Build tool:** Vite 8 + `@vitejs/plugin-react` + `vite-tsconfig-paths`

## Repository Structure

```text
src/
├── routes/              # TanStack Router file routes (/, /docs, /registry, __root.tsx)
├── components/          # Site chrome & shared UI
│   ├── ui/              # shadcn / Base UI primitives (button, dialog, menu, tabs, ...)
│   ├── gradient-ascii.tsx
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   └── theme-provider.tsx
├── registry/
│   └── editor/          # Distributable Lexical editor block (source for shadcn build)
│       ├── components/  # Dialogs, status bar, color picker, output inspector
│       ├── context/     # Adapter context (image upload, media picker)
│       ├── core/        # Node registry, theme map, showcase demo definitions
│       ├── nodes/       # Custom Lexical nodes (image, video, embed, layout, collapsible, showcase)
│       ├── plugins/     # Editor plugins & toolbar control groups
│       ├── styles/      # Editor-specific CSS (lexical-editor.css)
│       ├── ui/          # Editor-local UI wrappers & shared primitive re-exports
│       ├── utils/       # cn, embed parsing, export (HTML/MD), serialization
│       ├── editor.tsx   # Main Editor component
│       ├── index.ts     # Public entry exports (Editor, types)
│       └── type.ts      # EditorProps, EditorVariant, EditorFeatures, EditorChangeData
├── lib/                 # Shared site utilities (utils.ts)
├── styles.css           # Global Tailwind v4 styles and light/dark CSS tokens
├── router.tsx           # Router setup
└── routeTree.gen.ts     # Generated TanStack Router tree (do not hand-edit)
public/
├── r/                   # Generated registry JSON output (do not hand-edit)
└── *.jpg, *.mp4         # Landing page media assets
registry.json            # shadcn registry manifest (byphongphan-editor)
components.json          # shadcn CLI configuration (aliases, @coss registry)
docs/
├── DESIGN.md            # Design tokens, typography, layout, responsive & a11y
└── ENGINEERING.md       # Architecture, TypeScript, React/SSR, Lexical & registry rules
```

## Documentation Routing

Read only what applies to the current task:

- **UI, styling, layout, responsive, accessibility:** read [docs/DESIGN.md](docs/DESIGN.md)
- **Architecture, TypeScript, React/SSR, Lexical nodes/plugins, registry builds:** read [docs/ENGINEERING.md](docs/ENGINEERING.md)

## Commands

Only run scripts that exist in `package.json`:

- `pnpm dev` — start Vite dev server (`:3000`)
- `pnpm build` — run `vite build`
- `pnpm preview` — preview the production build locally
- `pnpm start` — run the built server (`.output/server/index.mjs`)
- `pnpm typecheck` — run `tsc --noEmit`
- `pnpm registry:build` — run `shadcn build` to generate `public/r/*.json` from `registry.json`

There are currently no `lint`, `check` (Prettier), or `test` scripts configured in `package.json`. Do not invoke scripts that do not exist.

## Core Rules

1. **Inspect before editing:** Check the target directory, nearby modules, and existing primitives/types before writing code. Do not invent files, APIs, or dependencies.
2. **Reuse before creating:** Prefer existing primitives in `src/components/ui/` and editor wrappers in `src/registry/editor/ui/` over duplicating components or utilities.
3. **Minimal, scoped changes:** Edit only what the task requires. Preserve existing behavior and avoid unrelated refactors, renames, or new abstractions.
4. **Never edit generated output:** Modify source files in `src/registry/`, `registry.json`, or `src/routes/` instead of hand-editing `public/r/` or `src/routeTree.gen.ts`.
5. **Keep the editor registry self-contained:** Everything inside `src/registry/editor/` must be installable via `shadcn build`. When adding a custom Lexical node, register it in `src/registry/editor/core/nodes.ts`. When changing files, npm dependencies, or shadcn UI dependencies used by the editor, update `registry.json` accordingly.
6. **No secrets in client code:** Keep credentials and tokens out of client bundles.
7. **Language convention:** Write identifiers, comments, types, and commit messages in English. User-facing copy follows the product's language.
8. **Verify proportionally:** Run `pnpm typecheck` after TypeScript/React changes, `pnpm build` after routing or bundling changes, and `pnpm registry:build` when changing `registry.json` or registry block packaging.
9. **Use `overflow` intentionally:** Do not add `overflow-hidden` indiscriminately on layout wrappers, cards, or interactive editor containers — it can clip shadows, focus rings, popovers, drag handles, and floating overlays. Only clip the specific inner element that needs scrolling or masking.
10. **SSR-safe browser code:** This app uses TanStack Start SSR. Guard browser-only rendering (e.g., WebGL canvases like `GradientASCII`) with `<ClientOnly>` or effects, avoid relying solely on `useEffect` for initial layout of positioned elements, and preserve `suppressHydrationWarning` on `<html>` for the theme init script.
11. **No filler or unrelated UI:** Never add decorative badges/pills (e.g., `UI`, `Registry ready`, announcement pills), fake status dots, vanity metric strips, redundant CTAs (such as a scroll link to a demo already on screen), or unrelated brand links/watermarks. Every visible element must serve a direct, real function for the editor or registry.
12. **Write user-facing content for the reader, not the maintainer:** When writing `README.md`, documentation, landing copy, or SEO metadata, lead directly with what the product does, how to install it, and how to use it (with real code examples and concise tables where every item has a clear purpose). Never include internal folder trees (`Repository Structure`), dev/build script dumps, or the showcase site's host framework stack (e.g., TanStack Start, Vite) in user-facing copy — keep internal repo maps and scripts in `AGENTS.md`, `docs/ENGINEERING.md`, or `CONTRIBUTING.md`.
