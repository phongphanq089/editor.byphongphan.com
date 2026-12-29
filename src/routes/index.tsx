import { ClientOnly, Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRight, Check, Terminal } from "lucide-react"
import { useRef, useState } from "react"

import { EditorBentoGrid } from "@/components/editor-bento-grid"
import LaserFlow from "@/components/laser-flow"
import { useTheme } from "@/components/theme-provider"
import { createCanonicalLink, createSeoMeta } from "@/config"
import { Editor } from "@/registry/editor"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: createSeoMeta("home"),
    links: [createCanonicalLink("/")],
  }),
  component: HomePage,
})

const INSTALL_CMD =
  "pnpm dlx shadcn@latest add https://editor.byphongphan.com/r/editor.json"

function HomePage() {
  const [copied, setCopied] = useState(false)
  const playgroundRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard may be blocked in non-secure contexts
    }
  }

  return (
    <div className="bg-background text-foreground">
      {/* 1. Hero Banner with LaserFlow + Live Interactive Playground */}
      <section className="relative border-b border-border/60">
        {/* Subtle Architectural Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:88px_88px] opacity-35 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_30%,#000_55%,transparent_100%)]"
          aria-hidden="true"
        />

        {/* LaserFlow WebGL Background (wraps cleanly around the Editor card) */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <ClientOnly fallback={null}>
            <LaserFlow
              surfaceRef={playgroundRef}
              beamPosition={0.68}
              color="#3847ff"
              theme={isDark ? "dark" : "light"}
              intensity={isDark ? 1.55 : 1.35}
              flare={1.45}
              spread={1.9}
              spill={0.95}
              fallLength={2.4}
              fog={0.2}
              dust={1.4}
              mouseInteraction
              intro
            />
          </ClientOnly>
        </div>

        {/* Left-Aligned Hero Copy Band */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-12">
          <div className="max-w-3xl">
            {/* Display Headline with Highlighted Word */}
            <h1 className="text-[clamp(1.45rem,6.2vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.04em] text-foreground sm:text-5xl sm:leading-[1.12] lg:text-6xl">
              <span className="block whitespace-nowrap">
                Don&apos;t Just Embed an Editor,
              </span>
              <span className="mt-1.5 block whitespace-nowrap">
                Own{" "}
                <span className="inline-block rounded-lg border border-border/70 bg-muted/75 px-2 py-0.5 font-medium text-foreground italic shadow-2xs sm:rounded-xl sm:px-3">
                  Composable
                </span>{" "}
                Ones.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Modular rich text editor registry powered by{" "}
              <strong className="font-semibold text-foreground">Lexical</strong>
              ,{" "}
              <strong className="font-semibold text-foreground">
                TypeScript
              </strong>
              ,{" "}
              <strong className="font-semibold text-foreground">
                Tailwind CSS
              </strong>
              , and{" "}
              <strong className="font-semibold text-foreground">coss ui</strong>
              . Copy the source once and customize every node, plugin, and
              adapter.
            </p>

            {/* Pill CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/docs"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-xs font-medium text-background shadow-sm transition-opacity hover:opacity-85 sm:text-sm"
              >
                <span>Read the Docs</span>
                <ArrowRight className="size-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => void handleCopyCommand()}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background/90 px-5 text-xs font-medium text-foreground shadow-2xs backdrop-blur-sm transition-colors hover:bg-muted sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-600" />
                    <span>Copied CLI Command</span>
                  </>
                ) : (
                  <>
                    <Terminal className="size-3.5 text-muted-foreground" />
                    <span>Copy CLI Command</span>
                  </>
                )}
              </button>
            </div>


          </div>
        </div>

        {/* Interactive Playground Surface (receives LaserFlow beam & spill) */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div
            ref={playgroundRef}
            id="live-editor"
            className="scroll-mt-24 rounded-2xl border border-border/80 bg-card p-2 shadow-[0_32px_80px_-32px_rgba(0,0,0,0.18)] dark:shadow-[0_32px_90px_-28px_rgba(0,0,0,0.65)] sm:p-3"
          >

            <ClientOnly
              fallback={
                <div className="flex min-h-[380px] items-center justify-center rounded-xl border border-border/70 bg-muted/20 text-sm text-muted-foreground">
                  Loading editor…
                </div>
              }
            >
              <Editor minHeight={360} />
            </ClientOnly>
          </div>
        </div>
      </section>

      {/* 2. Section Heading + Architecture Bento */}
      <section className="relative z-10 mx-auto max-w-6xl border-x border-border/60 px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            Ship a complete editor
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Built on Lexical and coss ui (Base UI) so you can customize the
            toolbar, nodes, and adapters without fighting a black-box package.
          </p>
        </div>

        <EditorBentoGrid
          className="mt-10"
          installCmd={INSTALL_CMD}
          copied={copied}
          onCopyCommand={() => void handleCopyCommand()}
        />
      </section>
    </div>
  )
}
