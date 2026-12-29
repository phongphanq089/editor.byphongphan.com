export type DocsNavItem = {
  title: string
  to:
    | "/docs"
    | "/docs/installation"
    | "/docs/api"
    | "/docs/adapters"
    | "/docs/customization"
  slug?: "installation" | "api" | "adapters" | "customization"
  description: string
}

export type DocsNavGroup = {
  label: string
  items: ReadonlyArray<DocsNavItem>
}

export type TocItem = {
  id: string
  label: string
}

export const DOCS_NAV_GROUPS: ReadonlyArray<DocsNavGroup> = [
  {
    label: "Getting Started",
    items: [
      {
        title: "Introduction",
        to: "/docs",
        description:
          "Architecture overview, included features, and quick-start usage.",
      },
      {
        title: "Installation",
        to: "/docs/installation",
        slug: "installation",
        description:
          "Install the registry block with shadcn CLI and configure SSR.",
      },
    ],
  },
  {
    label: "Guides & Reference",
    items: [
      {
        title: "API Reference",
        to: "/docs/api",
        slug: "api",
        description:
          "Complete reference for EditorProps, EditorFeatures, and EditorChangeData.",
      },
      {
        title: "Adapters & Media",
        to: "/docs/adapters",
        slug: "adapters",
        description:
          "Connect image uploads, custom media pickers, and save handlers.",
      },
      {
        title: "Custom Nodes & Styling",
        to: "/docs/customization",
        slug: "customization",
        description:
          "Extend BASIC_EDITOR_NODES and customize editor theme tokens.",
      },
    ],
  },
]

export const DOCS_PAGES: ReadonlyArray<DocsNavItem> = DOCS_NAV_GROUPS.flatMap(
  (group) => group.items
)

export function getAdjacentDocsPages(pathname: string): {
  prev: DocsNavItem | null
  next: DocsNavItem | null
} {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname
  const index = DOCS_PAGES.findIndex((item) => item.to === normalized)

  if (index === -1) {
    return { prev: null, next: null }
  }

  return {
    prev: index > 0 ? DOCS_PAGES[index - 1] : null,
    next: index < DOCS_PAGES.length - 1 ? DOCS_PAGES[index + 1] : null,
  }
}
