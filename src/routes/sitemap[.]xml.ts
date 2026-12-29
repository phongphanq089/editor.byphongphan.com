import { createFileRoute } from "@tanstack/react-router"

import { siteConfig } from "@/config"

interface SitemapRoute {
  path: string
  lastmod: string
  changefreq:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never"
  priority: string
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { DOCS_BY_SLUG } = await import("@/components/docs/docs-registry")
        const now = new Date().toISOString()

        const staticRoutes: SitemapRoute[] = [
          {
            path: "",
            lastmod: now,
            changefreq: "weekly",
            priority: "1.0",
          },
          {
            path: "/playground",
            lastmod: now,
            changefreq: "weekly",
            priority: "0.9",
          },
          {
            path: "/docs",
            lastmod: now,
            changefreq: "weekly",
            priority: "0.9",
          },
        ]

        const dynamicRoutes: SitemapRoute[] = Object.keys(DOCS_BY_SLUG).map(
          (slug) => ({
            path: `/docs/${slug}`,
            lastmod: now,
            changefreq: "weekly",
            priority: "0.8",
          })
        )

        const allRoutes = [...staticRoutes, ...dynamicRoutes]
        const host = (
          (import.meta.env.VITE_SITE_URL as string | undefined) || siteConfig.url
        ).replace(/\/+$/, "")

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `
  <url>
    <loc>${host}${route.path}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join("")}
</urlset>`

        return new Response(sitemap, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        })
      },
    },
  },
})
