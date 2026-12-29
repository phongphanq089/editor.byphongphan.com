import { createFileRoute } from "@tanstack/react-router"

import { siteConfig } from "@/config"

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const host = (
          (import.meta.env.VITE_SITE_URL as string | undefined) || siteConfig.url
        ).replace(/\/+$/, "")

        const robots = [
          "User-agent: *",
          "Allow: /",
          "",
          "User-agent: Google-Extended",
          "Allow: /",
          "",
          `Sitemap: ${host}/sitemap.xml`,
        ].join("\n")

        return new Response(robots, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        })
      },
    },
  },
})
