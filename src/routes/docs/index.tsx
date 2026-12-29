import { createFileRoute } from "@tanstack/react-router"

import { DocsPageLayout } from "@/components/docs/docs-page-layout"
import { DOCS_INDEX_PAGE } from "@/components/docs/docs-registry"
import { mdxComponents } from "@/components/docs/mdx-components"
import { createCanonicalLink, createSeoMeta, siteConfig } from "@/config"

export const Route = createFileRoute("/docs/")({
  head: () => ({
    meta: createSeoMeta({
      title: `${DOCS_INDEX_PAGE.meta.title} — ${siteConfig.name}`,
      description: DOCS_INDEX_PAGE.meta.description,
      path: "/docs",
    }),
    links: [createCanonicalLink("/docs")],
  }),
  component: DocsIntroductionPage,
})

function DocsIntroductionPage() {
  const { Component, meta } = DOCS_INDEX_PAGE

  return (
    <DocsPageLayout
      title={meta.title}
      description={meta.description}
      toc={meta.toc}
    >
      <Component components={mdxComponents} />
    </DocsPageLayout>
  )
}
