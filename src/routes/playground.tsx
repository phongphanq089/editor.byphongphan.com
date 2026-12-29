import { ClientOnly, createFileRoute } from "@tanstack/react-router"
import { Code2 } from "lucide-react"
import { useEffect, useState } from "react"

import { PlaygroundCodeSheet } from "@/components/playground-code-sheet"
import { Button } from "@/components/ui/button"
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/ui/frame"
import { createCanonicalLink, createSeoMeta } from "@/config"
import { cn } from "@/lib/utils"
import {
  loadDemoSourceFiles,
  PLAYGROUND_CATEGORIES,
  PLAYGROUND_DEMOS,
} from "@/playground/registry"
import type {
  PlaygroundCategory,
  PlaygroundDemoItem,
  PlaygroundSourceFile,
} from "@/playground/types"

export const Route = createFileRoute("/playground")({
  head: () => ({
    meta: createSeoMeta("playground"),
    links: [createCanonicalLink("/playground")],
  }),
  component: PlaygroundPage,
})

function EditorFallback({ minHeight }: { minHeight: number }) {
  return (
    <div
      style={{ minHeight }}
      className="flex flex-1 items-center justify-center rounded-xl bg-muted/20 text-sm text-muted-foreground"
    >
      Loading editor…
    </div>
  )
}

function PlaygroundPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | PlaygroundCategory
  >("all")
  const [activeDemo, setActiveDemo] = useState<PlaygroundDemoItem | null>(null)
  const [sourceFiles, setSourceFiles] = useState<PlaygroundSourceFile[]>([])
  const [loadingSource, setLoadingSource] = useState(false)

  const filteredDemos =
    selectedCategory === "all"
      ? PLAYGROUND_DEMOS
      : PLAYGROUND_DEMOS.filter((demo) => demo.category === selectedCategory)

  useEffect(() => {
    if (!activeDemo) {
      setSourceFiles([])
      setLoadingSource(false)
      return
    }

    let cancelled = false
    setLoadingSource(true)

    void loadDemoSourceFiles(activeDemo)
      .then((files) => {
        if (!cancelled) {
          setSourceFiles(files)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingSource(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [activeDemo])

  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-6xl border-x border-border/60 px-4 pt-24 pb-20 sm:px-6 sm:pt-28">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            Playground
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore composable editor presets, individual Lexical nodes, and
            standalone plugins side by side.
          </p>
        </header>

        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter playground demos by category"
        >
          {PLAYGROUND_CATEGORIES.map((category) => {
            const count =
              category.id === "all"
                ? PLAYGROUND_DEMOS.length
                : PLAYGROUND_DEMOS.filter(
                    (demo) => demo.category === category.id
                  ).length
            const isActive = selectedCategory === category.id

            return (
              <Button
                key={category.id}
                type="button"
                size="sm"
                variant={isActive ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="gap-1.5"
              >
                <span>{category.label}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    isActive ? "opacity-80" : "text-muted-foreground"
                  )}
                >
                  {count}
                </span>
              </Button>
            )
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:auto-rows-fr lg:grid-cols-2">
          {filteredDemos.map((item) => {
            const DemoComponent = item.component
            return (
              <Frame key={item.id} className="h-full">
                <FrameHeader>
                  <FrameTitle>{item.title}</FrameTitle>
                  <FrameDescription className="min-h-10">
                    {item.description}
                  </FrameDescription>
                </FrameHeader>

                <FramePanel
                  className={cn("flex flex-1 flex-col", item.panelClassName)}
                >
                  <ClientOnly fallback={<EditorFallback minHeight={220} />}>
                    <DemoComponent />
                  </ClientOnly>
                </FramePanel>

                <FrameFooter className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-xs text-muted-foreground">
                    {item.footer}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => setActiveDemo(item)}
                    className="shrink-0 gap-1.5"
                  >
                    <Code2 className="size-3.5" />
                    <span>Code</span>
                  </Button>
                </FrameFooter>
              </Frame>
            )
          })}
        </div>
      </div>

      <PlaygroundCodeSheet
        open={activeDemo !== null}
        onOpenChange={(open) => {
          if (!open) setActiveDemo(null)
        }}
        files={sourceFiles}
        loading={loadingSource}
      />
    </div>
  )
}
