import { siteConfig } from "./site.config"

export interface SeoConfig {
  title: string
  description: string
  path?: string
  keywords?: string[] | string
  ogImage?: string
  noIndex?: boolean
}

export type SeoMetaTag =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string }

export const defaultSeoConfig = {
  siteName: siteConfig.name,
  title: siteConfig.title,
  description: siteConfig.description,
  url: siteConfig.url,
  ogImage: siteConfig.ogImage,
  locale: siteConfig.locale,
  author: siteConfig.author.name,
  noIndex: false,
  keywords: [
    "Lexical editor",
    "rich text editor",
    "React rich text editor",
    "shadcn editor",
    "composable editor",
    "byphongphan editor",
  ],
}

export const pagesSeoConfig: Record<"home" | "docs" | "playground", SeoConfig> = {
  home: {
    title: siteConfig.title,
    description: siteConfig.description,
    path: "/",
  },
  docs: {
    title: "Documentation — byphongphan Editor",
    description:
      "Guides and API reference for installing, configuring, and extending byphongphan Editor.",
    path: "/docs",
  },
  playground: {
    title: "Playground — byphongphan Editor",
    description:
      "Interactive showcase and live playground for byphongphan Editor variants, feature toggles, and read-only rendering.",
    path: "/playground",
  },
}

/**
 * Converts a relative or root-relative path to a fully qualified absolute URL.
 */
export function toAbsoluteUrl(urlPath?: string): string {
  if (!urlPath || urlPath.trim() === "" || urlPath.trim() === "/") {
    return siteConfig.url
  }
  const trimmed = urlPath.trim()
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed
  }
  const cleanBase = siteConfig.url.replace(/\/+$/, "")
  const cleanPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`
  return `${cleanBase}${cleanPath}`
}

/**
 * Derives image MIME type from URL extension.
 */
export function getImageMimeType(url: string): string {
  const lower = url.toLowerCase().split("?")[0]
  if (lower.endsWith(".png")) return "image/png"
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg"
  if (lower.endsWith(".webp")) return "image/webp"
  if (lower.endsWith(".gif")) return "image/gif"
  if (lower.endsWith(".svg")) return "image/svg+xml"
  return "image/jpeg"
}

/**
 * Creates meta tags array for TanStack Router `head()`.
 */
export function createSeoMeta(
  config?: Partial<SeoConfig> | keyof typeof pagesSeoConfig
): SeoMetaTag[] {
  let resolved: Partial<SeoConfig> = {}

  if (typeof config === "string") {
    resolved = pagesSeoConfig[config]
  } else if (config) {
    resolved = config
  }

  const isRoot = !config

  const title = resolved.title?.trim() || defaultSeoConfig.title
  const description =
    resolved.description?.trim() || defaultSeoConfig.description

  const keywords = resolved.keywords
    ? Array.isArray(resolved.keywords)
      ? resolved.keywords.join(", ")
      : resolved.keywords
    : defaultSeoConfig.keywords.join(", ")

  const noIndex = resolved.noIndex ?? defaultSeoConfig.noIndex

  const metaList: SeoMetaTag[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ]

  if (isRoot || resolved.ogImage) {
    const image = toAbsoluteUrl(resolved.ogImage || defaultSeoConfig.ogImage)
    const mimeType = getImageMimeType(image)
    metaList.push(
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:type", content: mimeType },
      { property: "og:image:width", content: siteConfig.ogImageWidth },
      { property: "og:image:height", content: siteConfig.ogImageHeight },
      { property: "og:image:alt", content: title },
      { name: "twitter:image", content: image }
    )
  }

  if (isRoot) {
    metaList.push(
      { name: "keywords", content: keywords },
      { name: "author", content: defaultSeoConfig.author },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: defaultSeoConfig.siteName },
      { property: "og:locale", content: defaultSeoConfig.locale },
      { property: "og:url", content: defaultSeoConfig.url },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "robots",
        content: noIndex ? "noindex, nofollow" : "index, follow",
      }
    )
  } else {
    if (resolved.path) {
      metaList.push({ property: "og:url", content: toAbsoluteUrl(resolved.path) })
    }
    if (resolved.keywords) {
      metaList.push({ name: "keywords", content: keywords })
    }
    if (resolved.noIndex !== undefined) {
      metaList.push({
        name: "robots",
        content: resolved.noIndex ? "noindex, nofollow" : "index, follow",
      })
    }
  }

  return metaList
}

export function createCanonicalLink(path?: string) {
  return { rel: "canonical", href: toAbsoluteUrl(path) }
}

export function createSiteLinks() {
  return [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }]
}

export function createSoftwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    license: siteConfig.licenseUrl,
    codeRepository: siteConfig.repoUrl,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
  }
}
