import type { ComponentType } from "react"

export type BlogDemoCategory = "ui" | "animation" | "interaction" | "layout"

export interface BlogDemoEntry {
  id: string
  title: string
  description: string
  category: BlogDemoCategory
  kind: "comparison" | "single"
  badLabel?: string
  goodLabel?: string
  badDescription?: string
  goodDescription?: string
  BadComponent?: ComponentType
  GoodComponent?: ComponentType
  Component?: ComponentType
}

/**
 * Built-in showcase demo registry for the editor's ShowcaseNode.
 * Replace or extend this array with your own interactive components.
 */
export const BLOG_DEMOS: BlogDemoEntry[] = []

export function getBlogDemoById(id: string): BlogDemoEntry | undefined {
  return BLOG_DEMOS.find((demo) => demo.id === id)
}
