# Contributing to editor.byphongphan.com

Thank you for your interest in contributing to **editor.byphongphan.com**! Contributions are welcome—from bug fixes and accessibility improvements to new custom Lexical nodes, plugins, and documentation.

Please review this guide before opening a Pull Request.

---

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md). Please report any unacceptable behavior to [phongphanq089@gmail.com](mailto:phongphanq089@gmail.com).

---

## How Can I Contribute?

- **Report Bugs:** Report editor, rendering, serialization, or UI issues via [GitHub Issues](https://github.com/phongphanq089/editor.byphongphan.com/issues).
- **Propose Nodes or Plugins:** Suggest new custom Lexical nodes, toolbar controls, or export adapters.
- **Improve Documentation:** Refine setup instructions, `EditorProps` / `EditorFeatures` references, or usage examples.
- **Optimize & Polish:** Improve accessibility, keyboard navigation, bundle size, or SSR safety.

---

## Development Workflow

### 1. Fork & Branch

1. Fork the repository on GitHub: `https://github.com/phongphanq089/editor.byphongphan.com`
2. Clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/editor.byphongphan.com.git
   cd editor.byphongphan.com
   ```
3. Install dependencies and create a descriptive branch from `main`:
   ```bash
   pnpm install
   git checkout -b feat/callout-node
   ```

### 2. Follow Project Conventions

Before making changes, please review [AGENTS.md](./AGENTS.md), [docs/DESIGN.md](./docs/DESIGN.md), and [docs/ENGINEERING.md](./docs/ENGINEERING.md):

- **Strict TypeScript:** Follow `verbatimModuleSyntax: true` (`import type` for type-only imports) and avoid `any`.
- **Self-Contained Registry:** Keep `src/registry/editor/` clean and portable so consumers can install it via the shadcn CLI.
- **Design Tokens:** Use semantic CSS tokens (`bg-background`, `text-foreground`, `border-border`) and Base UI primitives in `src/components/ui/`.
- **SSR Safety:** Guard browser-only APIs (`window`, `document`, WebGL, `localStorage`) inside effects, handlers, or `<ClientOnly>`.

### 3. Adding or Modifying Custom Lexical Nodes / Plugins

1. Add or update the node in `src/registry/editor/nodes/` or plugin in `src/registry/editor/plugins/`.
2. Register every custom node in `BASIC_EDITOR_NODES` inside `src/registry/editor/core/nodes.ts`.
3. Keep `registry.json` synced if you add npm dependencies or shadcn `registryDependencies`.
4. Rebuild the registry manifests when changing registry packaging:
   ```bash
   pnpm registry:build
   ```

---

## Verification

Before committing or opening a Pull Request, verify your changes locally:

```bash
# 1. TypeScript check
pnpm typecheck

# 2. Production build
pnpm build

# 3. Registry build (if registry.json or registry packaging changed)
pnpm registry:build
```

---

## Commit Guidelines

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` A new feature, node, or plugin (e.g., `feat(editor): add table node support`)
- `fix:` A bug fix (e.g., `fix(export): preserve code language on markdown export`)
- `docs:` Documentation updates
- `refactor:` Code refactoring without behavior changes
- `perf:` Performance improvements

---

## Submitting a Pull Request

1. Push your branch to your fork:
   ```bash
   git push origin feat/callout-node
   ```
2. Open a Pull Request against `main` on `phongphanq089/editor.byphongphan.com`.
3. Complete the [Pull Request Template](.github/pull_request_template.md).

---

## License Notice

By contributing to this repository, you agree that your contributions will be licensed under the project's [MIT License](./LICENSE.md).
