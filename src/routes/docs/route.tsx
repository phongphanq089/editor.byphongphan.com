import {
  Link,
  Outlet,
  createFileRoute,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router"
import { ChevronDown } from "lucide-react"

import { DOCS_NAV_GROUPS, DOCS_PAGES } from "@/components/docs/docs-nav"
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuTrigger,
} from "@/components/ui/menu"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
})

function DocsLayout() {
  const navigate = useNavigate()
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname
  const currentPage =
    DOCS_PAGES.find((page) => page.to === normalizedPath) ?? DOCS_PAGES[0]

  return (
    <div className="mx-auto max-w-6xl border-x border-border/60 pt-12">
      {/* Mobile sticky section switcher */}
      <div className="sticky top-12 z-30 border-b border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur-sm sm:px-6 lg:hidden">
        <Menu>
          <MenuTrigger className="flex w-full items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            <span className="truncate">Docs: {currentPage.title}</span>
            <ChevronDown className="size-4 shrink-0 text-foreground/70" />
          </MenuTrigger>
          <MenuPopup align="start" className="w-[calc(100vw-2rem)] max-w-xs">
            {DOCS_NAV_GROUPS.map((group) => (
              <MenuGroup key={group.label}>
                <MenuGroupLabel>{group.label}</MenuGroupLabel>
                {group.items.map((item) => {
                  const isActive = item.to === normalizedPath
                  return (
                    <MenuItem
                      key={item.to}
                      onClick={() =>
                        void (item.slug
                          ? navigate({
                              to: "/docs/$slug",
                              params: { slug: item.slug },
                            })
                          : navigate({ to: "/docs" }))
                      }
                      className={cn(
                        isActive && "bg-accent font-medium text-foreground"
                      )}
                    >
                      {item.title}
                    </MenuItem>
                  )
                })}
              </MenuGroup>
            ))}
          </MenuPopup>
        </Menu>
      </div>

      <div className="flex items-stretch">
        {/* Desktop left navigation rail */}
        <aside
          aria-label="Documentation navigation"
          className="hidden w-56 shrink-0 border-r border-border/60 lg:block"
        >
          <div className="sticky top-12 max-h-[calc(100dvh-3rem)] overflow-y-auto px-5 py-8">
            <nav className="space-y-5">
              {DOCS_NAV_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="border-t border-border/60 pt-5 first:border-t-0 first:pt-0"
                >
                  <p className="mb-2 text-[13px] font-semibold text-foreground">
                    {group.label}
                  </p>
                  <ul className="space-y-0.5 border-l border-border/70">
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.slug ? "/docs/$slug" : "/docs"}
                          params={
                            item.slug ? { slug: item.slug } : undefined
                          }
                          activeOptions={{ exact: true }}
                          className="-ml-px block rounded-r-md border-l-2 border-transparent py-1.5 pl-3 text-sm text-foreground/70 outline-none transition-colors hover:text-foreground focus-visible:bg-muted/50 focus-visible:text-foreground"
                          activeProps={{
                            className:
                              "border-foreground font-medium text-foreground",
                          }}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main route content */}
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
