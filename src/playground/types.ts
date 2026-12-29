import type { ComponentType } from "react"

export type PlaygroundCategory = "presets" | "nodes" | "plugins"

export interface PlaygroundSourceFile {
  path: string
  language: string
  code: string
}

export interface PlaygroundDemoItem {
  id: string
  category: PlaygroundCategory
  title: string
  description: string
  footer: string
  panelClassName?: string
  /** Relative path inside `src/playground/` (e.g. "demos/basic-editor-demo.tsx") */
  demoFile: string
  /** Relative paths inside `src/registry/` (e.g. "editor/editor.tsx") */
  sourceFiles?: ReadonlyArray<string>
  component: ComponentType
}
