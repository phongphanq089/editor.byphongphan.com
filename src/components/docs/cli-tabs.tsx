import { Check, Copy, Terminal } from "lucide-react"
import { useState } from "react"

import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type PackageManager = "pnpm" | "npm" | "yarn" | "bun"

const DEFAULT_COMMANDS: Record<PackageManager, string> = {
  pnpm: "pnpm dlx shadcn@latest add https://editor.byphongphan.com/r/editor.json",
  npm: "npx shadcn@latest add https://editor.byphongphan.com/r/editor.json",
  yarn: "yarn dlx shadcn@latest add https://editor.byphongphan.com/r/editor.json",
  bun: "bunx --bun shadcn@latest add https://editor.byphongphan.com/r/editor.json",
}

const PACKAGE_MANAGERS: ReadonlyArray<PackageManager> = [
  "pnpm",
  "npm",
  "yarn",
  "bun",
]

type CliTabsProps = {
  commands?: Partial<Record<PackageManager, string>>
  className?: string
}

export function CliTabs({ commands, className }: CliTabsProps) {
  const [activePm, setActivePm] = useState<PackageManager>("pnpm")
  const [copied, setCopied] = useState(false)

  const resolvedCommands: Record<PackageManager, string> = {
    ...DEFAULT_COMMANDS,
    ...commands,
  }

  const activeCommand = resolvedCommands[activePm]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCommand)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API may be unavailable in restricted or non-secure contexts
    }
  }

  return (
    <div
      className={cn(
        "my-5 rounded-lg border border-border bg-muted/35",
        className
      )}
    >
      <Tabs
        value={activePm}
        onValueChange={(value) => {
          if (typeof value === "string") {
            setActivePm(value as PackageManager)
          }
        }}
        className="gap-0"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border/70 px-3 py-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <Terminal
              className="size-3.5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <TabsList variant="underline" size="sm" className="py-0">
              {PACKAGE_MANAGERS.map((pm) => (
                <TabsTab key={pm} value={pm} className="font-mono text-xs">
                  {pm}
                </TabsTab>
              ))}
            </TabsList>
          </div>

          <button
            type="button"
            onClick={() => void handleCopy()}
            aria-label="Copy command"
            className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2 font-mono text-xs font-medium whitespace-nowrap text-foreground/75 transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>Copy command</span>
              </>
            )}
          </button>
        </div>

        {PACKAGE_MANAGERS.map((pm) => (
          <TabsPanel key={pm} value={pm}>
            <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-foreground">
              <code>{resolvedCommands[pm]}</code>
            </pre>
          </TabsPanel>
        ))}
      </Tabs>
    </div>
  )
}
