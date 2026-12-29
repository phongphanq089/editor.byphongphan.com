import { Check, Copy } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"

type CodeBlockProps = {
  code: string
  language?: string
  filename?: string
  className?: string
}

export function CodeBlock({
  code,
  language,
  filename,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const trimmedCode = code.trim()
  const headerLabel = filename ?? language

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(trimmedCode)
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
      <div className="flex items-center justify-between border-b border-border/70 px-3.5 py-2">
        <span className="font-mono text-xs font-medium text-foreground/75">
          {headerLabel ?? "code"}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-label="Copy code"
          className="inline-flex h-6 items-center gap-1.5 rounded-md px-2 font-mono text-xs font-medium text-foreground/75 transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-foreground">
        <code>{trimmedCode}</code>
      </pre>
    </div>
  )
}
