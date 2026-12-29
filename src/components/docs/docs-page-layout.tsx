import { Link, useRouterState } from "@tanstack/react-router"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { type ReactNode, useEffect, useState } from "react"

import { cn } from "@/lib/utils"
import { type TocItem, getAdjacentDocsPages } from "./docs-nav"

type DocsPageLayoutProps = {
  title: string
  description: string
  toc?: ReadonlyArray<TocItem>
  children: ReactNode
}

export function DocsPageLayout({
  title,
  description,
  toc = [],
  children,
}: DocsPageLayoutProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const { prev, next } = getAdjacentDocsPages(pathname)
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "")

  useEffect(() => {
    if (toc.length === 0) return

    const elements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
            break
          }
        }
      },
      {
        rootMargin: "-80px 0px -65% 0px",
        threshold: 0,
      }
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [toc])

  return (
    <div className="flex items-stretch">
      <article className="min-w-0 flex-1 px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="max-w-[68ch]">
          <header className="border-b border-border/60 pb-6">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-foreground/80 sm:text-[17px]">
              {description}
            </p>
          </header>

          <div className="text-[15px] leading-7 text-foreground/85 sm:text-base">
            {children}
          </div>

          {(prev || next) && (
            <nav
              aria-label="Documentation pagination"
              className="mt-12 grid grid-cols-1 gap-3 border-t border-border/60 pt-6 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  to={prev.slug ? "/docs/$slug" : "/docs"}
                  params={prev.slug ? { slug: prev.slug } : undefined}
                  className="group flex flex-col items-start rounded-lg border border-border/70 p-3.5 transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/65">
                    <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                    <span>Previous</span>
                  </span>
                  <span className="mt-1 text-sm font-medium text-foreground">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {next && (
                <Link
                  to={next.slug ? "/docs/$slug" : "/docs"}
                  params={next.slug ? { slug: next.slug } : undefined}
                  className="group flex flex-col items-end rounded-lg border border-border/70 p-3.5 text-right transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/65">
                    <span>Next</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 text-sm font-medium text-foreground">
                    {next.title}
                  </span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </article>

      {toc.length > 0 && (
        <aside
          aria-label="On this page"
          className="hidden w-52 shrink-0 border-l border-border/60 xl:block"
        >
          <div className="sticky top-12 px-5 py-8">
            <p className="text-[13px] font-medium text-foreground">
              On this page
            </p>
            <ul className="mt-3 space-y-1 border-l border-border/70">
              {toc.map((item) => {
                const isActive = activeId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={cn(
                        "-ml-px block rounded-r-md border-l-2 py-1 pl-3 text-[13px] outline-none transition-colors focus-visible:bg-muted/50 focus-visible:text-foreground",
                        isActive
                          ? "border-foreground font-medium text-foreground"
                          : "border-transparent text-foreground/70 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>
      )}
    </div>
  )
}

export function DocsSection({
  id,
  children,
  className,
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "mt-8 scroll-mt-20 border-t border-border/60 pt-8 first:mt-8 first:border-t-0 first:pt-0",
        className
      )}
    >
      {children}
    </section>
  )
}

export function DocsHeading({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      className={cn(
        "text-xl font-semibold tracking-tight text-foreground",
        className
      )}
    >
      {children}
    </h2>
  )
}
