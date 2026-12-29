import { Link } from "@tanstack/react-router"
import {
  ArrowRight,
  BookOpen,
  Moon,
  Package,
  Play,
  Sun,
} from "lucide-react"

import { EditorLogo } from "@/components/editor-logo"
import { useTheme } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/docs", label: "Docs", icon: BookOpen },
  { to: "/registry", label: "Registry", icon: Package },
] as const

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto flex h-12 max-w-6xl items-center justify-between rounded-b-2xl border-x border-b border-border/70 bg-background/75 px-4 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:px-6 dark:bg-background/65 dark:shadow-[0_12px_36px_-18px_rgba(0,0,0,0.65)]">
        {/* Left: Logo + Badge + Icon Nav */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            aria-label="editor.byphongphan.com home"
          >
            <EditorLogo size={30} className="shrink-0" />
          </Link>

          <nav
            className="flex items-center gap-0.5 sm:gap-1"
            aria-label="Primary"
          >
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground sm:px-2.5"
                )}
                activeProps={{
                  className: "bg-muted/60 text-foreground",
                }}
              >
                <Icon className="size-3.5 opacity-80" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
            <a
              href="/#live-editor"
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground sm:px-2.5"
            >
              <Play className="size-3.5 opacity-80" />
              <span className="hidden sm:inline">Playground</span>
            </a>
          </nav>
        </div>

        {/* Right: Utility Icon Buttons + Primary CTA */}
        <div className="flex items-center gap-1.5">
          <a
            href="https://github.com/phongphanq089/editor.byphongphan.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-8 items-center justify-center rounded-lg border border-border/70 bg-background/70 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="GitHub repository"
            title="GitHub"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex size-8 items-center justify-center rounded-lg border border-border/70 bg-background/70 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="size-3.5" />
            ) : (
              <Moon className="size-3.5" />
            )}
          </button>

          <Link
            to="/registry"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-medium text-background shadow-2xs transition-opacity hover:opacity-85"
          >
            <span>Install</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>
    </header>
  )
}
