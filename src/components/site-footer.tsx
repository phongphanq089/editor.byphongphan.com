import { Link } from "@tanstack/react-router"

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-border/60 bg-background pt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 text-foreground"
              aria-hidden="true"
            >
              <rect width="24" height="24" rx="6" fill="currentColor" />
              <path
                d="M7 8.5H17M7 12H14M7 15.5H11.5"
                stroke="var(--background)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="15.75" cy="15.5" r="1.5" fill="var(--background)" />
            </svg>
            <span className="text-sm font-semibold tracking-tight">
              byphongphan
            </span>
          </div>

          <p className="text-sm font-medium tracking-tight text-foreground">
            Own the editor source.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4 md:grid-cols-5">
          <div>
            <h3 className="text-xs font-semibold text-foreground">Editor</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              <li>
                <a
                  href="#live-editor"
                  className="transition-colors hover:text-foreground"
                >
                  Live Playground
                </a>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="transition-colors hover:text-foreground"
                >
                  Custom Nodes
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="transition-colors hover:text-foreground"
                >
                  Plugins & Toolbar
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="transition-colors hover:text-foreground"
                >
                  Serialization
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-foreground">Registry</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              <li>
                <Link
                  to="/registry"
                  className="transition-colors hover:text-foreground"
                >
                  Catalog
                </Link>
              </li>
              <li>
                <Link
                  to="/registry"
                  className="transition-colors hover:text-foreground"
                >
                  CLI Install
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="transition-colors hover:text-foreground"
                >
                  Adapters
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-foreground">Stack</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              <li>
                <a
                  href="https://lexical.dev"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  Lexical
                </a>
              </li>
              <li>
                <a
                  href="https://coss.com/ui/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  coss ui (Base UI)
                </a>
              </li>
              <li>
                <a
                  href="https://tanstack.com/start"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  TanStack Start
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-foreground">Project</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              <li>
                <a
                  href="https://byphongphan.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  byphongphan.com
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 flex flex-col items-start justify-end gap-2 sm:col-span-4 md:col-span-1 md:items-end">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <span>Registry ready</span>
              <span className="size-1.5 rounded-full bg-emerald-500" />
            </span>
          </div>
        </div>
      </div>

      {/* Oversized subtle watermark */}
      <div
        className="pointer-events-none mt-10 select-none overflow-hidden text-center"
        aria-hidden="true"
      >
        <p className="-mb-6 text-[18vw] leading-[0.82] font-semibold tracking-[-0.06em] text-foreground/[0.045] sm:-mb-10">
          byphongphan
        </p>
      </div>
    </footer>
  )
}
