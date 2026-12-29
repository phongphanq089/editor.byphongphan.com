import type { MDXComponents } from "mdx/types"
import type { ComponentType } from "react"

import AdaptersMdx, { meta as adaptersMeta } from "@/content/docs/adapters.mdx"
import ApiMdx, { meta as apiMeta } from "@/content/docs/api.mdx"
import CustomizationMdx, {
  meta as customizationMeta,
} from "@/content/docs/customization.mdx"
import IndexMdx, { meta as indexMeta } from "@/content/docs/index.mdx"
import InstallationMdx, {
  meta as installationMeta,
} from "@/content/docs/installation.mdx"

export type MdxTocItem = {
  id: string
  label: string
}

export type MdxPageMeta = {
  title: string
  description: string
  toc: ReadonlyArray<MdxTocItem>
}

export type DocsMdxEntry = {
  Component: ComponentType<{ components?: MDXComponents }>
  meta: MdxPageMeta
}

export const DOCS_INDEX_PAGE: DocsMdxEntry = {
  Component: IndexMdx,
  meta: indexMeta,
}

export const DOCS_BY_SLUG: Record<string, DocsMdxEntry> = {
  installation: {
    Component: InstallationMdx,
    meta: installationMeta,
  },
  api: {
    Component: ApiMdx,
    meta: apiMeta,
  },
  adapters: {
    Component: AdaptersMdx,
    meta: adaptersMeta,
  },
  customization: {
    Component: CustomizationMdx,
    meta: customizationMeta,
  },
}
