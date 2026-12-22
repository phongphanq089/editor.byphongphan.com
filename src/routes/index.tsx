import { ClientOnly, Link, createFileRoute } from "@tanstack/react-router"
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileCode2,
  FileJson,
  FileText,
  Folder,
  Globe,
  Terminal,
} from "lucide-react"
import { useState } from "react"

import GradientASCII from "@/components/gradient-ascii"
import { useTheme } from "@/components/theme-provider"
import { Editor } from "@/registry/editor"

export const Route = createFileRoute("/")({
  component: HomePage,
})

const INSTALL_CMD =
  "pnpm dlx shadcn@latest add https://editor.byphongphan.com/r/editor.json"

const STATS = [
  { label: "Lexical Packages", value: "11+" },
  { label: "Custom Nodes", value: "6" },
  { label: "Export Formats", value: "4" },
  { label: "CLI Command", value: "1" },
]

const MODULE_TREE = [
  { name: "nodes/", count: "6 custom nodes", type: "dir" as const },
  { name: "plugins/", count: "8 behavior plugins", type: "dir" as const },
  { name: "toolbar/", count: "8 control groups", type: "dir" as const },
  { name: "editor.tsx", count: "main composer", type: "file" as const },
  { name: "serialize.ts", count: "json / html / md", type: "file" as const },
  { name: "theme.ts", count: "tailwind classes", type: "file" as const },
]

function HomePage() {
  const [copied, setCopied] = useState(false)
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
      {/* 1. Centered Hero + Framed Video Showcase (Grid + GradientASCII) */}
      <section className="relative overflow-hidden border-b border-border/60">
        {/* Subtle Architectural Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:88px_88px] opacity-35 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_30%,#000_55%,transparent_100%)]"
          aria-hidden="true"
        />

        {/* GradientASCII WebGL Background */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-65"
          aria-hidden="true"
        >
          <ClientOnly fallback={null}>
            <GradientASCII
              lightMode={!isDark}
              shape="horizon"
              colors={
                isDark
                  ? ["#18181b", "#3f3f46", "#71717a", "#d4d4d8"]
                  : ["#f4f3ef", "#deddd8", "#b4b4ae", "#73736d"]
              }
              cellSize={18}
              density={0.72}
              glyphOpacity={isDark ? 0.45 : 0.34}
              gradientOpacity={isDark ? 0.42 : 0.28}
              glow={isDark ? 0.16 : 0.06}
              grain={0.035}
              speed={0.8}
              flow={0.45}
              clickEffect="wave"
              mouseInteraction
              intro
            />
          </ClientOnly>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_26%,var(--color-background)_0%,transparent_80%)] opacity-85" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Centered Hero Text Band */}
        <div className="relative z-10 border-b border-border/50">
          <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-24 pb-12 text-center sm:px-6 sm:pt-32 sm:pb-16">
            {/* Announcement Pill */}
            <Link
              to="/registry"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 p-1 pr-3 text-xs font-medium text-foreground shadow-2xs backdrop-blur-sm transition-colors hover:bg-muted/80"
            >
              <span className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background">
                Registry
              </span>
              <span className="text-muted-foreground">
                Lexical 0.54 + coss ui (Base UI)
              </span>
              <ArrowRight className="size-3 text-muted-foreground" />
            </Link>

            {/* Centered Display Headline with Highlighted Word */}
            <h1 className="mt-7 text-4xl leading-[1.12] font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
              <span className="block">Don&apos;t Just Embed an Editor,</span>
              <span className="mt-1.5 block">
                Own{" "}
                <span className="inline-block rounded-xl border border-border/70 bg-muted/75 px-3 py-0.5 font-medium text-foreground italic shadow-2xs">
                  Composable
                </span>{" "}
                Ones.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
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

            {/* Centered Pill CTA Row */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#live-editor"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-xs font-medium text-background shadow-sm transition-opacity hover:opacity-85 sm:text-sm"
              >
                <span>Try Live Editor</span>
                <ArrowRight className="size-3.5" />
              </a>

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

            {/* Compact Centered Metrics */}
            <dl className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-1.5">
                  <dd className="font-semibold text-foreground">
                    {stat.value}
                  </dd>
                  <dt className="text-[11px]">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Centered Framed Hero Image (Light & Dark, zero-flicker swap) */}
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-[0_32px_80px_-32px_rgba(0,0,0,0.18)] dark:shadow-[0_32px_90px_-28px_rgba(0,0,0,0.65)]">
            <img
              src="/hero-editor.jpg"
              alt="Minimalist rich text editor UI preview with toolbar, code block, and custom node picker"
              width={1600}
              height={900}
              className="block h-auto w-full object-cover dark:hidden"
            />
            <img
              src="/hero-editor-dark.jpg"
              alt="Minimalist rich text editor UI dark mode preview with toolbar, code block, and custom node picker"
              width={1600}
              height={900}
              className="hidden h-auto w-full object-cover dark:block"
            />
          </div>
        </div>
      </section>

      {/* 2. Section Heading + Live Interactive Editor Bento */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            Ship a complete editor
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Built on Lexical and coss ui (Base UI) so you can customize the
            toolbar, nodes, and adapters without fighting a black-box package.
          </p>
        </div>

        {/* Bento Row 1: Full-Width Live Interactive Editor Card */}
        <div
          id="live-editor"
          className="mt-10 scroll-mt-20 overflow-hidden rounded-2xl border border-border/70 bg-card p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                Interactive Playground
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Try Markdown shortcuts (<code># </code>, <code>**bold**</code>,{" "}
                <code>- list</code>), draggable blocks, Shiki code highlighting,
                and the output inspector directly below.
              </p>
            </div>
            <Link
              to="/registry"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-foreground underline-offset-4 hover:underline"
            >
              View registry spec
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <ClientOnly
            fallback={
              <div className="flex min-h-[380px] items-center justify-center rounded-xl border border-border/70 bg-muted/20 text-sm text-muted-foreground">
                Loading editor…
              </div>
            }
          >
            <Editor minHeight={340} />
          </ClientOnly>
        </div>

        {/* Bento Row 2: 7 / 5 Asymmetric Split */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border/70 bg-card p-6 lg:col-span-7 sm:p-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Modular Node & Plugin System
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Every node, dialog, and toolbar group lives in its own focused
                file—easy to extend, prune, or theme for your product.
              </p>

              <ul className="mt-5 space-y-2 text-xs text-muted-foreground sm:text-sm">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    Image, Video, Embed, Layout, Collapsible & Showcase nodes
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    Shiki syntax highlighting with lazy-loaded languages
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    Draggable blocks, breakout controls & Markdown paste
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    Accessible Base UI primitives via coss ui components
                  </span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {MODULE_TREE.map((entry) => (
                <div
                  key={entry.name}
                  className="rounded-lg border border-border/70 bg-muted/25 px-3 py-2.5"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-foreground">
                    {entry.type === "dir" ? (
                      <Folder className="size-3.5 text-muted-foreground" />
                    ) : (
                      <FileCode2 className="size-3.5 text-muted-foreground" />
                    )}
                    <span className="truncate">{entry.name}</span>
                  </div>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {entry.count}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border/70 bg-card p-6 lg:col-span-5 sm:p-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Multi-Format Output
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Receive clean, typed state snapshots on every change via{" "}
                <code className="font-mono text-foreground">onChange</code> and{" "}
                <code className="font-mono text-foreground">onReady</code>.
              </p>

              <ul className="mt-5 space-y-2 text-xs text-muted-foreground sm:text-sm">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>Serialized Lexical JSON for database persistence</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>Clean HTML export for email or SSR rendering</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>Markdown & plain text extraction built in</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {[
                { label: "JSON", icon: FileJson },
                { label: "HTML", icon: Globe },
                { label: "Markdown", icon: FileText },
                { label: "Text", icon: Code2 },
              ].map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2.5 py-1.5 font-mono text-[11px] font-medium text-foreground"
                >
                  <Icon className="size-3 text-muted-foreground" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bento Row 3: 5 / 7 Asymmetric Split */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border/70 bg-card p-6 lg:col-span-5 sm:p-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Single-Command Install
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Distributed as a standard shadcn registry item so your team
                always owns the final code.
              </p>
            </div>

            <div className="rounded-xl border border-border/70 bg-muted/30 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium text-muted-foreground">
                  TERMINAL
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyCommand()}
                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                >
                  {copied ? (
                    <>
                      <Check className="size-3 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-foreground">
                {INSTALL_CMD}
              </pre>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border/70 bg-card p-6 lg:col-span-7 sm:p-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Adapter-Ready Media & Variants
              </h3>
              <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Plug in your own S3, R2, or ImageKit upload handler and media
                library modal through simple React props—no hardcoded backend
                assumptions.
              </p>

              <ul className="mt-5 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2 sm:text-sm">
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    <code className="font-mono text-foreground">default</code> &{" "}
                    <code className="font-mono text-foreground">basic</code>{" "}
                    variants
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    <code className="font-mono text-foreground">frameless</code>{" "}
                    canvas mode
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    Custom{" "}
                    <code className="font-mono text-foreground">
                      onUploadImage
                    </code>{" "}
                    adapter
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-foreground" />
                  <span>
                    Optional{" "}
                    <code className="font-mono text-foreground">
                      renderMediaPicker
                    </code>{" "}
                    hook
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["default", "basic", "frameless", "mobile"] as const).map(
                (variant) => (
                  <span
                    key={variant}
                    className="rounded-md border border-border/80 bg-muted/30 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    variant="{variant}"
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Warm Stone CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="rounded-2xl bg-[#f4f3ef] px-6 py-16 text-center dark:bg-muted/40 sm:px-12 sm:py-20">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            Start owning your editor today.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-xs text-muted-foreground sm:text-sm">
            Copy the source into your app, customize every block with coss ui,
            and ship fast.
          </p>
          <div className="mt-7">
            <Link
              to="/registry"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-foreground px-5 text-xs font-medium text-background transition-opacity hover:opacity-85 sm:text-sm"
            >
              <span>Browse Registry</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
