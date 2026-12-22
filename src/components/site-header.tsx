import { Link } from "@tanstack/react-router"
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Moon,
  Package,
  Play,
  Sun,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/docs", label: "Docs", icon: BookOpen },
  { to: "/registry", label: "Registry", icon: Package },
] as const

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-6">
      <div className="pointer-events-auto mx-auto flex h-12 max-w-4xl items-center justify-between rounded-b-2xl border-x border-b border-border/70 bg-background/75 px-3 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:px-4 dark:bg-background/65 dark:shadow-[0_12px_36px_-18px_rgba(0,0,0,0.65)]">
        {/* Left: Logo + Badge + Icon Nav */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            aria-label="editor.byphongphan.com home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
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
            <span className="rounded border border-border/80 bg-muted/60 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-foreground uppercase">
              UI
            </span>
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
            href="https://byphongphan.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-8 items-center justify-center rounded-lg border border-border/70 bg-background/70 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="byphongphan.com"
            title="byphongphan.com"
          >
            <ExternalLink className="size-3.5" />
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
