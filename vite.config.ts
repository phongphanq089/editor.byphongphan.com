import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import mdx from "@mdx-js/rollup"
import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import { defineConfig } from "vite"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function getDocsStaticPaths(): string[] {
  const docsDir = path.resolve(__dirname, "./src/content/docs")
  if (!fs.existsSync(docsDir)) return []

  return fs
    .readdirSync(docsDir)
    .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
    .map((file) => `/docs/${file.replace(/\.mdx$/, "")}`)
    .sort()
}

const docsStaticPaths = getDocsStaticPaths()

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },
  server: {
    port: 3000,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      srcDirectory: "src",
      prerender: {
        enabled: true,
        crawlLinks: false,
        autoStaticPathsDiscovery: false,
        concurrency: 1,
      },
      pages: [
        { path: "/" },
        { path: "/docs" },
        ...docsStaticPaths.map((p) => ({ path: p })),
      ],
      sitemap: {
        enabled: true,
        host: "https://editor.byphongphan.com",
      },
    }),
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      }),
    },
    viteReact({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
  ],
})
