import { Link } from "@tanstack/react-router"

import { EditorLogo } from "@/components/editor-logo"
import { SpotlightText } from "@/components/spotlight-text"
import { useTheme } from "@/components/theme-provider"

export function SiteFooter() {
  const { theme } = useTheme()

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="border-b border-border/60">
        <div className="mx-auto max-w-6xl border-x border-border/60">
        {/* Top row: Brand left / Nav right */}
        <div className="grid grid-cols-1 divide-y divide-border/60 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="flex flex-col gap-1.5 px-5 py-6 sm:px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            >
              <EditorLogo size={32} className="shrink-0 text-foreground" />
              <span>Editor</span>
            </Link>
            <p className="text-xs text-muted-foreground">
              Modular Lexical rich text editor registry.
            </p>
          </div>

          <div className="flex items-center px-5 py-6 sm:justify-end sm:px-6">
            <nav
              aria-label="Footer"
              className="grid w-full grid-cols-3 gap-x-4 gap-y-2.5 text-xs text-muted-foreground sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-end sm:gap-x-5 sm:gap-y-2"
            >
              <a
                href="/#live-editor"
                className="transition-colors hover:text-foreground"
              >
                Playground
              </a>
              <Link
                to="/docs"
                className="transition-colors hover:text-foreground"
              >
                Docs
              </Link>
              <Link
                to="/registry"
                className="transition-colors hover:text-foreground"
              >
                Registry
              </Link>
              <a
                href="https://lexical.dev"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                Lexical
              </a>
              <a
                href="https://base-ui.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                Base UI
              </a>
              <a
                href="https://github.com/phongphanq089/editor.byphongphan.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-3.5"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>GitHub</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom row: Attribution left / License right */}
        <div className="grid grid-cols-1 divide-y divide-border/60 border-t border-border/60 text-xs text-muted-foreground sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <p className="px-5 py-3.5 sm:px-6">
            Designed &amp; developed by{" "}
            <a
              href="https://byphongphan.com"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              phongphan
            </a>
            .
          </p>
          <div className="flex items-center px-5 py-3.5 sm:justify-end sm:px-6">
            <a
              href="https://github.com/phongphanq089/editor.byphongphan.com/blob/main/LICENSE.md"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              MIT License
            </a>
          </div>
        </div>
        </div>
      </div>

      <SpotlightText text="lexical editor" theme={theme} className="mt-6" />
    </footer>
  )
}
