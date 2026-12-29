# DESIGN.md

Design system and UI rules for **editor.byphongphan.com**. The visual style follows a monochrome, typography-first aesthetic with clean borders and restrained surface contrast, supporting both light and dark modes.

Source of truth for tokens: [src/styles.css](../src/styles.css).
Editor-specific styles: [src/registry/editor/styles/lexical-editor.css](../src/registry/editor/styles/lexical-editor.css).

## 1. Priority Order

When design requirements compete, protect them in this order:

1. Preserve real content, editor functionality, and registry accuracy.
2. Preserve the host stack (Tailwind CSS v4, Base UI / shadcn `new-york`, tokens in `src/styles.css`).
3. Make the primary message, install command, and live editor demo immediately clear.
4. Apply restraint: monochrome surfaces, sharp alignment, zero decorative filler.
5. Fit the canvas: adjust density and chrome for the specific route or editor variant (see Section 5).
6. Refine responsive behavior, focus states, and subtle motion.

## 2. Typography

No custom webfont package is currently installed; typography uses Tailwind's default system `sans` and `mono` stacks.

Typography rules:

- Use font weights `400` (body), `500` (labels / subtle emphasis), and `600` (headings / strong emphasis).
- Prefer sentence case and tight negative tracking on large headings (`tracking-tight`).
- Use monospace (`font-mono`) for CLI commands, JSON/HTML/Markdown output, registry item types, counts, and technical metadata.
- Keep reading measure comfortable (around 60–68ch) for documentation and prose inside the editor.
- Do not shrink body text to compensate for poor layout.

## 3. Color System

Use semantic Tailwind/CSS tokens (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, `text-primary-foreground`) instead of hard-coded colors.

Tokens defined in `src/styles.css` (`:root` is light by default; `.dark` is toggled by `ThemeProvider` via `THEME_INIT_SCRIPT` using `localStorage` key `editor-theme` and falling back to `prefers-color-scheme: dark`):

| Role                         | Light theme (`:root`)          | Dark theme (`.dark`)            |
| ---------------------------- | ------------------------------ | ------------------------------- |
| `--background`               | `oklch(1 0 0)`                 | `oklch(0.145 0 0)`              |
| `--foreground`               | `oklch(0.145 0 0)`             | `oklch(0.985 0 0)`              |
| `--card` / `--popover`       | `oklch(1 0 0)`                 | `oklch(0.205 0 0)`              |
| `--primary`                  | `oklch(0.205 0 0)`             | `oklch(0.922 0 0)`              |
| `--primary-foreground`       | `oklch(0.985 0 0)`             | `oklch(0.205 0 0)`              |
| `--secondary` / `--muted`    | `oklch(0.97 0 0)`              | `oklch(0.269 0 0)`              |
| `--muted-foreground`         | `oklch(0.556 0 0)`             | `oklch(0.708 0 0)`              |
| `--border`                   | `oklch(0.922 0 0)`             | `oklch(1 0 0 / 10%)`            |
| `--input`                    | `oklch(0.922 0 0)`             | `oklch(1 0 0 / 15%)`            |
| `--ring`                     | `oklch(0.708 0 0)`             | `oklch(0.556 0 0)`              |

Status tokens (`--destructive`, `--success`, `--warning`, `--info` and their `*-foreground` pairs) are reserved for semantic feedback. Never rely on color alone to communicate state.

Arbitrary colors are allowed only for syntax highlighting (Shiki), user-selected text colors inside the editor, or themed WebGL backgrounds (`LaserFlow` accent beam).

## 4. Layout, Surfaces & Styling

- Reuse `cn()` (`@/lib/utils` for site UI, `./utils/cn` inside the distributable editor) and existing variants from `src/components/ui/`.
- Do not introduce a parallel CSS layer or duplicate design system. Keep editor-only rules (contenteditable, checkbox list, code gutter, draggable block handles) in `src/registry/editor/styles/lexical-editor.css`.
- Base radius is `--radius: 0.625rem` with `--radius-sm`, `--radius-md`, `--radius-lg`, and `--radius-xl` derived from it.
- **Radius restraint:** Prefer crisp radii (`rounded-md` for controls/inputs/buttons, `rounded-lg` or `rounded-xl` for cards/frames, `rounded-sm` for compact tags). Reserve `rounded-full` for circular or pill elements (dots, avatars, switches, badges).
- **Opaque sticky & floating surfaces:** Sticky headers, editor toolbars, dialogs, popovers, and status bars should use solid opaque surface and border tokens (`bg-card`, `bg-background`, `border-border`) so underlying content never bleeds through.
- **Rounded-corner clipping:** On strongly rounded frames and mockups (`rounded-xl`+), use `overflow-clip isolate` on the outer shell only when needed so square child edges do not bleed outside the bezel without trapping floating overlays.
- **Composable Base UI primitives:** Prefer compound component trees (`Trigger`, `Content`, `Item`, etc.) built on `@base-ui/react` over rigid monolithic prop configs.
- Keep heights, spacing, and alignment consistent across sibling toolbar buttons, control groups, and dialog footers.

## 5. Canvas Rules by Area

| Area                 | Location                        | Primary job                                           | Density & tone                                                                |
| -------------------- | ------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Landing / Hero**   | `src/routes/index.tsx`          | Showcase the editor, install command, and live demo   | Spacious, architectural grid + `LaserFlow` landing on the Interactive Playground |
| **Documentation**    | `src/routes/docs/index.tsx`     | Installation, API (`EditorProps`, `EditorFeatures`)   | Comfortable reading measure (60–68ch), clear headings, scannable code blocks  |
| **Registry Browser** | `src/routes/registry/index.tsx` | List installable items from `registry.json`           | Crisp card framing, monospace install commands and item types                 |
| **Lexical Editor**   | `src/registry/editor/`          | Interactive rich text editing across 4 presets        | Clean toolbar separation, uncluttered canvas, CSS-variable-driven styling     |

## 6. Responsive, Overlays & Motion

- **Mobile-first safety:** Support narrow mobile screens through wide desktop viewports. Prevent unintended page-level horizontal overflow; intentional horizontal scroll is fine for code blocks, CLI commands, and compact toolbar strips.
- **Multi-column editor layouts:** Collapse `.lexical-layout-container` to a single column below `640px` (already handled in `lexical-editor.css`).
- **Labels:** Use `whitespace-nowrap` on short buttons, tabs, and pills; pair `shrink-0 whitespace-nowrap tabular-nums` on counters/metadata with `min-w-0 flex-1 truncate` on primary titles.
- **Overlays:** Reuse existing `Dialog`, `Popover`, `DropdownMenu` (`menu.tsx`), and `Tooltip` primitives so focus trap, Escape handling, portals, and scroll lock behave consistently.
- **Motion:** Keep motion purposeful and subtle. Respect `prefers-reduced-motion`. Animate GPU-composited properties (`transform`, `opacity`) — especially for draggable block handles and drop-target lines (`will-change: transform`).

## 7. Accessibility Checklist

- Use semantic HTML (`<button>`, `<a>`, ordered headings); never use clickable `<div>`s for actions.
- Preserve visible `:focus-visible` states and full keyboard navigation (both site UI and editor toolbar controls).
- Provide meaningful `alt` text for images and accessible names / tooltips for icon-only toolbar buttons.
- Verify contrast in both light (`:root`) and dark (`.dark`) themes.
- Handle `disabled`, `readOnly`, and empty/placeholder states visibly.

## 8. UX Copy & Guardrails

- **Active, specific copy:** Name actions clearly (`Copy command`, `Insert video`, `Save changes`), not vague labels (`Submit`).
- **Errors & empty states:** State what went wrong and how to fix it (e.g., invalid embed URL, failed image upload).
- **Flat active indicators:** Communicate active toolbar/tab state with crisp color, background, or border tokens instead of glowing shadows.
- **Overflow restraint:** Never apply `overflow-hidden` casually to outer wrappers or editor shells. It clips shadows, focus rings, tooltips, popovers, and the draggable block handle. Scope clipping/scrolling strictly to the inner container that needs it.
- **Zero filler chrome:** Never add meaningless badges (`UI`, `Registry ready`), announcement pills, vanity stat counters, duplicate links, or unrelated brand marks. Cut every label, pill, and icon that does not directly help the user use, inspect, or install the editor.
