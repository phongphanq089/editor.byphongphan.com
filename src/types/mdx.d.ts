declare module "*.mdx" {
  import type { MDXComponents } from "mdx/types"
  import type { ComponentType } from "react"

  export type MdxTocItem = {
    id: string
    label: string
  }

  export type MdxPageMeta = {
    title: string
    description: string
    toc: ReadonlyArray<MdxTocItem>
  }

  export const meta: MdxPageMeta

  const MDXContent: ComponentType<{
    components?: MDXComponents
  }>

  export default MDXContent
}
