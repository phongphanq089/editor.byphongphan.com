import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  Folder,
  X,
} from "lucide-react"
import { useMemo, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
} from "@/components/ui/code-block"
import { Sheet, SheetClose, SheetPopup } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import type { PlaygroundSourceFile } from "@/playground/types"

export type CodeExplorerFile = PlaygroundSourceFile

interface TreeNode {
  name: string
  path: string
  kind: "folder" | "file"
  children: TreeNode[]
}

function buildFileTree(files: ReadonlyArray<CodeExplorerFile>): TreeNode[] {
  const root: TreeNode[] = []

  for (const file of files) {
    const parts = file.path.split("/").filter(Boolean)
    let level = root
    let currentPath = ""

    parts.forEach((part, index) => {
      currentPath = currentPath ? `${currentPath}/${part}` : part
      const isFile = index === parts.length - 1
      let existing = level.find((node) => node.name === part)

      if (!existing) {
        existing = {
          name: part,
          path: currentPath,
          kind: isFile ? "file" : "folder",
          children: [],
        }
        level.push(existing)
      }

      level = existing.children
    })
  }

  return root
}

function collectFolderPaths(nodes: TreeNode[]): string[] {
  const paths: string[] = []
  for (const node of nodes) {
    if (node.kind === "folder") {
      paths.push(node.path, ...collectFolderPaths(node.children))
    }
  }
  return paths
}

interface PlaygroundCodeSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  files: ReadonlyArray<CodeExplorerFile>
  loading?: boolean
}

export function PlaygroundCodeSheet({
  open,
  onOpenChange,
  files,
  loading = false,
}: PlaygroundCodeSheetProps) {
  const [selectedPath, setSelectedPath] = useState<string | null>(null)
  const [wrap, setWrap] = useState(false)
  const [collapsedFolders, setCollapsedFolders] = useState<Set<string>>(
    () => new Set()
  )

  const tree = useMemo(() => buildFileTree(files), [files])
  const activeFile =
    files.find((file) => file.path === selectedPath) ?? files[0]

  const toggleFolder = (folderPath: string) => {
    setCollapsedFolders((prev) => {
      const next = new Set(prev)
      if (next.has(folderPath)) {
        next.delete(folderPath)
      } else {
        next.add(folderPath)
      }
      return next
    })
  }

  const renderTree = (nodes: TreeNode[], depth = 0) =>
    nodes.map((node) => {
      if (node.kind === "folder") {
        const isOpen = !collapsedFolders.has(node.path)
        return (
          <div key={node.path}>
            <button
              type="button"
              onClick={() => toggleFolder(node.path)}
              style={{ paddingLeft: `${depth * 12 + 8}px` }}
              className="flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-left text-xs text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
            >
              {isOpen ? (
                <ChevronDown className="size-3.5 shrink-0 opacity-70" />
              ) : (
                <ChevronRight className="size-3.5 shrink-0 opacity-70" />
              )}
              <Folder className="size-3.5 shrink-0 opacity-80" />
              <span className="truncate">{node.name}</span>
            </button>
            {isOpen && <div>{renderTree(node.children, depth + 1)}</div>}
          </div>
        )
      }

      const isActive = activeFile?.path === node.path
      return (
        <button
          key={node.path}
          type="button"
          onClick={() => setSelectedPath(node.path)}
          style={{ paddingLeft: `${depth * 12 + 24}px` }}
          className={cn(
            "flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left text-xs transition-colors",
            isActive
              ? "bg-muted font-medium text-foreground"
              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          )}
        >
          <FileCode2 className="size-3.5 shrink-0 opacity-80" />
          <span className="truncate">{node.name}</span>
        </button>
      )
    })

  // Ensure initial folder state doesn't retain stale keys across different file sets
  useMemo(() => collectFolderPaths(tree), [tree])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetPopup
        side="right"
        variant="inset"
        showCloseButton={false}
        className="w-[min(96vw,1080px)] max-w-none bg-muted/60 p-2.5 sm:max-w-[1080px]"
      >
        <div className="flex h-full min-h-0 flex-col gap-2.5 sm:flex-row">
          {/* Left Pane: File Explorer */}
          <aside className="flex max-h-48 w-full shrink-0 flex-col overflow-hidden rounded-xl border border-border/80 bg-background sm:max-h-none sm:w-64">
            <div className="flex h-11 shrink-0 items-center justify-between border-b border-border/70 px-3.5">
              <span className="text-xs font-semibold text-foreground">
                Explorer
              </span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {files.length} files
              </span>
            </div>

            <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-2">
              {renderTree(tree)}
            </div>
          </aside>

          {/* Right Pane: Code Viewer */}
          <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-border/80 bg-background">
            {loading && files.length === 0 ? (
              <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
                Loading source…
              </div>
            ) : (
              activeFile && (
              <CodeBlock
                code={activeFile.code}
                language={activeFile.language}
                showLineNumbers
                wrap={wrap}
                onWrapChange={setWrap}
                variant="ghost"
                className="flex h-full min-h-0 flex-1 flex-col"
              >
                <CodeBlockHeader className="h-11 justify-between border-border/70 px-3.5">
                  <div className="flex min-w-0 items-center gap-2 text-xs text-foreground">
                    <FileCode2 className="size-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate font-mono">
                      {activeFile.path}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="rounded-md border border-border/80 bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground uppercase">
                      {activeFile.language}
                    </span>

                    <Button
                      type="button"
                      size="xs"
                      variant={wrap ? "secondary" : "ghost"}
                      onClick={() => setWrap((prev) => !prev)}
                      className="h-7 px-2 text-xs"
                    >
                      Wrap
                    </Button>

                    <CodeBlockCopyButton />

                    <SheetClose
                      render={
                        <Button
                          type="button"
                          size="icon-xs"
                          variant="ghost"
                          aria-label="Close"
                          className="size-7"
                        />
                      }
                    >
                      <X className="size-3.5" />
                    </SheetClose>
                  </div>
                </CodeBlockHeader>

                <div className="min-h-0 flex-1 overflow-auto">
                  <CodeBlockContent className="h-full" />
                </div>
              </CodeBlock>
              )
            )}
          </section>
        </div>
      </SheetPopup>
    </Sheet>
  )
}
