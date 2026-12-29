import { createFileRoute } from "@tanstack/react-router"

import { DocsPageLayout } from "@/components/docs/docs-page-layout"
import { DOCS_INDEX_PAGE } from "@/components/docs/docs-registry"
import { mdxComponents } from "@/components/docs/mdx-components"

export const Route = createFileRoute("/docs/")({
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
