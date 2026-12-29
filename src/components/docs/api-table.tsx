import { ChevronDown } from "lucide-react"
import { useState } from "react"

import { cn } from "@/lib/utils"

export type ApiTableRow = {
  name: string
  type: string
  defaultValue?: string
  description: string
  optional?: boolean
  status?: "active" | "reserved"
}

type ApiTableProps = {
  rows: ReadonlyArray<ApiTableRow>
  propLabel?: string
  typeLabel?: string
  defaultExpandedCount?: number
}

export function ApiTable({
  rows,
  propLabel = "Prop",
  typeLabel = "Type",
  defaultExpandedCount = 2,
}: ApiTableProps) {
  const [openSet, setOpenSet] = useState<Set<string>>(
    () => new Set(rows.slice(0, defaultExpandedCount).map((row) => row.name))
  )

  const allExpanded = rows.length > 0 && openSet.size === rows.length

  const toggleRow = (name: string) => {
    setOpenSet((prev) => {
      const next = new Set(prev)
      if (next.has(name)) {
        next.delete(name)
      } else {
        next.add(name)
      }
      return next
    })
  }

  const toggleAll = () => {
    if (allExpanded) {
      setOpenSet(new Set())
    } else {
      setOpenSet(new Set(rows.map((row) => row.name)))
    }
  }

  return (
    <div className="my-5 rounded-xl border border-border/70 bg-card/30 p-2">
      <div className="flex items-center justify-between px-3 pt-1.5 pb-2.5">
        <span className="text-xs font-medium text-foreground/65">
          {propLabel}
        </span>

        <div className="flex items-center gap-4">
          <span className="hidden text-xs font-medium text-foreground/65 sm:inline">
            {typeLabel}
          </span>
          <button
            type="button"
            onClick={toggleAll}
            className="text-xs font-medium text-foreground/75 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        {rows.map((row) => {
          const isOpen = openSet.has(row.name)
          return (
            <div
              key={row.name}
              className={cn(
                "rounded-lg border transition-colors",
                isOpen
                  ? "border-border/80 bg-muted/25"
                  : "border-transparent hover:bg-muted/30"
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleRow(row.name)}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left outline-none focus-visible:bg-muted/50"
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <code className="rounded-md border border-border/70 bg-muted/70 px-2 py-0.5 font-mono text-[13px] font-medium text-foreground">
                    {row.name}
                    {row.optional ? "?" : ""}
                  </code>
                  {row.status === "reserved" && (
                    <span className="font-mono text-xs text-foreground/55">
                      (planned)
                    </span>
                  )}
                </span>

                <span className="flex max-w-[50%] shrink-0 items-center gap-2.5">
                  <span className="truncate font-mono text-[13px] text-foreground/70">
                    {row.type}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 text-foreground/60 transition-transform duration-150",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-border/60 px-3 pt-3 pb-3.5">
                  <p className="text-sm leading-6 text-foreground/85">
                    {row.description}
                  </p>

                  <div className="mt-3.5 grid grid-cols-[72px_minmax(0,1fr)] gap-y-2 text-xs">
                    <span className="pt-0.5 text-foreground/60">
                      {typeLabel}
                    </span>
                    <code className="font-mono text-[13px] font-medium break-words text-foreground">
                      {row.type}
                    </code>

                    {row.defaultValue !== undefined && (
                      <>
                        <span className="pt-0.5 text-foreground/60">
                          Default
                        </span>
                        <code className="font-mono text-[13px] font-medium break-words text-foreground">
                          {row.defaultValue}
                        </code>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
