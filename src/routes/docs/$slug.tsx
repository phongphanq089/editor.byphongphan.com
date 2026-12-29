import { createFileRoute, notFound } from "@tanstack/react-router"

import { DocsPageLayout } from "@/components/docs/docs-page-layout"
import { DOCS_BY_SLUG } from "@/components/docs/docs-registry"
import { mdxComponents } from "@/components/docs/mdx-components"
import { createCanonicalLink, createSeoMeta, siteConfig } from "@/config"

export const Route = createFileRoute("/docs/$slug")({
  loader: ({ params }) => {
    if (!DOCS_BY_SLUG[params.slug]) {
      throw notFound()
    }
    return { slug: params.slug }
  },
  head: ({ params }) => {
    const entry = DOCS_BY_SLUG[params.slug]
    if (!entry) return {}
    const path = `/docs/${params.slug}`
    return {
      meta: createSeoMeta({
        title: `${entry.meta.title} — ${siteConfig.name}`,
        description: entry.meta.description,
        path,
      }),
      links: [createCanonicalLink(path)],
    }
  },
  component: DocsSlugPage,
})

function DocsSlugPage() {
  const { slug } = Route.useParams()
  const entry = DOCS_BY_SLUG[slug]

  if (!entry) {
    return null
  }

  const { Component, meta } = entry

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
