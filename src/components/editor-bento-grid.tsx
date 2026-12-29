import {
  Check,
  ChevronsUpDown,
  Code2,
  Columns2,
  FileCode2,
  FileJson,
  FileText,
  Film,
  Globe,
  Image,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useId, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

interface EditorBentoGridProps {
  installCmd: string
  copied: boolean
  onCopyCommand: () => void
  className?: string
}

interface EditorModuleItem {
  id: string
  label: string
  detail: string
  icon: LucideIcon
}

interface OutputFormatItem {
  id: "json" | "html" | "markdown" | "text"
  label: string
  shortLabel: string
  badge: string
  icon: LucideIcon
  lines: string[]
}

const EDITOR_MODULES: readonly EditorModuleItem[] = [
  {
    id: "image",
    label: "Image Node",
    detail:
      "Paste, drag-drop, or upload via custom onUploadImage & renderMediaPicker adapters.",
    icon: Image,
  },
  {
    id: "video",
    label: "Video Node",
    detail:
      "Embed native MP4/WebM players with captioning, alignment, and responsive sizing.",
    icon: Film,
  },
  {
    id: "embed",
    label: "Embed Node",
    detail:
      "Auto-parse YouTube, Vimeo, Figma, and CodePen URLs into clean interactive frames.",
    icon: Globe,
  },
  {
    id: "layout",
    label: "Layout Node",
    detail:
      "Multi-column grid containers that collapse gracefully to a single column on mobile.",
    icon: Columns2,
  },
  {
    id: "collapsible",
    label: "Collapsible",
    detail:
      "Expandable details blocks with keyboard-accessible titles and nested rich content.",
    icon: ChevronsUpDown,
  },
  {
    id: "code",
    label: "Shiki Code",
    detail:
      "Syntax-highlighted code blocks with lazy-loaded languages, line gutters, and collapse.",
    icon: Code2,
  },
]

const OUTPUT_FORMATS: readonly OutputFormatItem[] = [
  {
    id: "json",
    label: "JSON",
    shortLabel: "JSON",
    badge: "state.json",
    icon: FileJson,
    lines: [
      '{',
      '  "root": {',
      '    "type": "root",',
      '    "children": [',
      '      { "type": "heading", "tag": "h2" },',
      '      { "type": "code", "language": "ts" }',
      '    ]',
      '  }',
      '}',
    ],
  },
  {
    id: "html",
    label: "HTML",
    shortLabel: "HTML",
    badge: "export.html",
    icon: Globe,
    lines: [
      '<article class="prose">',
      '  <h2>Composable Editor</h2>',
      '  <p>Clean semantic markup for SSR</p>',
      '  <pre data-lang="ts"><code>...</code></pre>',
      '</article>',
    ],
  },
  {
    id: "markdown",
    label: "Markdown",
    shortLabel: "MD",
    badge: "content.md",
    icon: FileText,
    lines: [
      '## Composable Editor',
      '',
      'Paste or type **Markdown** shortcuts',
      '- Draggable block handles',
      '- `default | basic | frameless | mobile`',
    ],
  },
  {
    id: "text",
    label: "Text",
    shortLabel: "Text",
    badge: "plain.txt",
    icon: FileCode2,
    lines: [
      'Composable Editor',
      '',
      'Plain text extraction for search',
      'indexing, word counts, and',
      'isEmpty validation.',
    ],
  },
]

const LIFTED_TILES = new Set([
  4, 11, 19, 27, 36, 44, 52, 61, 70, 79, 88, 96, 107, 118, 129, 138, 148, 159,
  168, 177, 185,
])
const BRIGHT_TILES = new Set([14, 39, 65, 92, 115, 142, 163, 181])

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(media.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  return reduced
}

function BentoPanel({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const grainId = useId().replace(/:/g, "")

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[inset_0_1px_rgba(255,255,255,0.7),0_12px_32px_rgba(24,24,27,0.06)] dark:shadow-[inset_0_1px_rgba(255,255,255,0.03),0_12px_32px_rgba(0,0,0,0.28)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.75),transparent_48%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03),transparent_48%)]"
      />
      {children}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 size-full opacity-[0.05] mix-blend-multiply dark:opacity-[0.08] dark:mix-blend-soft-light"
      >
        <filter id={grainId} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="3"
            seed="11"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.5" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainId})`} />
      </svg>
    </section>
  )
}

function PointerBadge({
  label,
  inverted = false,
  active = false,
  className,
  style,
}: {
  label: string
  inverted?: boolean
  active?: boolean
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={cn(
        "pointer-events-none absolute z-30 flex flex-col items-start transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        active && "-translate-y-7 -rotate-2",
        className
      )}
    >
      <svg
        width="22"
        height="26"
        viewBox="0 0 26 30"
        fill="none"
        className="h-auto w-[18px] drop-shadow-md sm:w-[21px]"
      >
        <path
          d="M2.2 2.5 22 15.1l-9.4 2.1-4.1 9.1L2.2 2.5Z"
          className={
            inverted
              ? "fill-foreground stroke-background"
              : "fill-[#3847ff] stroke-white"
          }
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          "ml-2.5 -mt-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-tight shadow-md sm:px-3 sm:py-1 sm:text-xs",
          inverted
            ? "bg-foreground text-background"
            : "border border-white/25 bg-[#3847ff] text-white"
        )}
      >
        {label}
      </span>
    </div>
  )
}

function ModulesPanel({ reducedMotion }: { reducedMotion: boolean }) {
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setSelected((prev) => (prev + 1) % EDITOR_MODULES.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const activeModule = EDITOR_MODULES[selected]
  const cursorLeft = `${14 + (72 * selected) / (EDITOR_MODULES.length - 1)}%`

  return (
    <BentoPanel className="min-h-[340px] sm:min-h-[320px] lg:col-span-12">
      {/* Architectural tile grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 grid h-[76%] grid-cols-[repeat(24,minmax(0,1fr))] grid-rows-[repeat(8,minmax(0,1fr))] gap-px overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
        }}
      >
        {Array.from({ length: 192 }, (_, index) => (
          <span
            key={index}
            className={cn(
              "border border-border/35 bg-muted/20",
              LIFTED_TILES.has(index) && "bg-muted/45",
              BRIGHT_TILES.has(index) && "bg-muted/70"
            )}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[76%] bg-[radial-gradient(ellipse_at_50%_20%,transparent_18%,var(--color-card)_98%)]"
      />

      {/* Interactive 6-module tile row */}
      <div className="relative z-10 mx-auto flex max-w-[780px] items-center gap-2 px-4 pt-8 sm:gap-3 sm:px-8 sm:pt-10">
        {EDITOR_MODULES.map((item, index) => {
          const Icon = item.icon
          const isActive = selected === index
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={item.label}
              aria-pressed={isActive}
              className={cn(
                "group relative flex aspect-square min-w-0 flex-1 flex-col items-center justify-center rounded-xl border bg-gradient-to-br from-background to-muted/70 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3847ff]",
                isActive
                  ? "-translate-y-1 scale-[1.03] border-[#3847ff]/60 text-[#3847ff] shadow-[0_12px_28px_-8px_rgba(56,71,255,0.32)] dark:border-[#3847ff]/70 dark:text-[#7c87ff]"
                  : "border-border/80 text-muted-foreground hover:-translate-y-0.5 hover:text-foreground"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-lg bg-[#3847ff]/10 blur-md"
                />
              )}
              <Icon className="relative size-5 transition-transform duration-300 group-hover:scale-105 sm:size-6" />
              <span className="relative mt-1.5 hidden text-[10px] font-medium tracking-tight sm:block">
                {item.label.replace(" Node", "")}
              </span>
            </button>
          )
        })}
      </div>

      {/* Gliding cursors */}
      <PointerBadge
        label="Lexical"
        style={{ left: cursorLeft, top: "45%" }}
      />
      <PointerBadge
        label="Base UI"
        inverted
        className="left-[64%] top-[56%] sm:left-[68%] sm:top-[58%]"
      />

      {/* Bottom copy */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-5 sm:px-7 sm:pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Modular Node & Plugin System
          </h3>
          <span className="rounded-md border border-[#3847ff]/30 bg-[#3847ff]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#3847ff] dark:text-[#8e98ff]">
            {activeModule.label}
          </span>
        </div>
        <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {activeModule.detail}
        </p>
      </div>
    </BentoPanel>
  )
}

function OutputPanel({ reducedMotion }: { reducedMotion: boolean }) {
  const [formatIndex, setFormatIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setFormatIndex((prev) => (prev + 1) % OUTPUT_FORMATS.length)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const activeFormat = OUTPUT_FORMATS[formatIndex]
  const FormatIcon = activeFormat.icon

  return (
    <BentoPanel className="min-h-[410px] sm:min-h-[340px] lg:col-span-7">
      {/* Subtle radial dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 0.75px, transparent 0.85px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Sliding Output Card */}
      <div className="relative z-10 flex h-[230px] items-start justify-center px-4 pt-5 sm:absolute sm:inset-y-0 sm:right-0 sm:left-auto sm:h-auto sm:w-[54%] sm:justify-end sm:px-6 sm:pt-6">
        <div
          key={activeFormat.id}
          className="animate-bento-slide-up w-full max-w-[330px] overflow-hidden rounded-xl border border-border/90 bg-background/95 p-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.16)] backdrop-blur-sm dark:shadow-[0_18px_42px_-12px_rgba(0,0,0,0.6)]"
        >
          <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-foreground">
              <FormatIcon className="size-3.5 text-[#3847ff] dark:text-[#8e98ff]" />
              <span>{activeFormat.badge}</span>
            </div>
            <span className="rounded bg-[#3847ff]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#3847ff] dark:text-[#8e98ff]">
              {activeFormat.label}
            </span>
          </div>
          <pre className="mt-3 overflow-hidden font-mono text-[10.5px] leading-[1.55] text-muted-foreground">
            {activeFormat.lines.join("\n")}
          </pre>
        </div>
      </div>

      {/* Bottom fog fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[52%] bg-gradient-to-t from-card via-card/90 to-transparent"
      />

      {/* Bottom-left copy + format switcher */}
      <div className="relative z-20 px-5 pt-2 pb-5 sm:absolute sm:inset-x-0 sm:bottom-0 sm:max-w-[52%] sm:px-7 sm:pb-7">
        <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
          Multi-Format Output
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Typed snapshots on every edit via{" "}
          <code className="font-mono text-foreground">onChange</code> and{" "}
          <code className="font-mono text-foreground">onReady</code>.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {OUTPUT_FORMATS.map((fmt, index) => (
            <button
              key={fmt.id}
              type="button"
              onClick={() => setFormatIndex(index)}
              aria-pressed={index === formatIndex}
              className={cn(
                "rounded-md border px-2 py-1 font-mono text-[10px] font-medium transition-colors",
                index === formatIndex
                  ? "border-[#3847ff]/50 bg-[#3847ff]/12 text-[#3847ff] dark:text-[#8e98ff]"
                  : "border-border/80 bg-muted/40 text-muted-foreground hover:text-foreground"
              )}
            >
              {fmt.shortLabel}
            </button>
          ))}
        </div>
      </div>
    </BentoPanel>
  )
}

function InstallPanel({
  installCmd,
  copied,
  onCopyCommand,
  reducedMotion,
}: {
  installCmd: string
  copied: boolean
  onCopyCommand: () => void
  reducedMotion: boolean
}) {
  const [spotlight, setSpotlight] = useState(true)

  useEffect(() => {
    if (reducedMotion) {
      setSpotlight(false)
      return
    }
    let offTimer: number | undefined
    const trigger = () => {
      setSpotlight(true)
      offTimer = window.setTimeout(() => setSpotlight(false), 1600)
    }
    const firstOff = window.setTimeout(() => setSpotlight(false), 1600)
    const loop = window.setInterval(trigger, 4200)
    return () => {
      window.clearTimeout(firstOff)
      if (offTimer !== undefined) window.clearTimeout(offTimer)
      window.clearInterval(loop)
    }
  }, [reducedMotion])

  const isLit = copied || spotlight

  return (
    <BentoPanel className="min-h-[340px] lg:col-span-5">
      {/* Concentric rounded rings + center CTA */}
      <div className="relative flex h-[215px] items-center justify-center overflow-hidden">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((ring) => (
          <div
            key={ring}
            aria-hidden="true"
            className="pointer-events-none absolute border border-border/55"
            style={{
              width: 196 + ring * 26,
              height: 88 + ring * 18,
              borderRadius: 22 + ring * 3,
              opacity: Math.max(0.14, 0.72 - ring * 0.075),
            }}
          />
        ))}

        <button
          type="button"
          onClick={onCopyCommand}
          className={cn(
            "relative z-10 inline-flex h-[70px] min-w-[190px] items-center justify-center gap-2.5 rounded-[18px] border px-6 text-lg font-semibold tracking-tight transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3847ff]",
            isLit
              ? "scale-[1.02] border-[#3847ff] bg-[#3847ff] text-white shadow-[0_14px_34px_-8px_rgba(56,71,255,0.55)]"
              : "border-border bg-background text-foreground shadow-sm hover:border-[#3847ff]/50"
          )}
        >
          {copied ? (
            <>
              <Check className="size-5" />
              <span>Copied CLI</span>
            </>
          ) : (
            <>
              <Terminal className="size-5" />
              <span>Copy CLI</span>
            </>
          )}
        </button>

        <PointerBadge
          label="You"
          active={isLit}
          className="left-[58%] top-[68%]"
        />
      </div>

      {/* Bottom copy */}
      <div className="relative z-20 px-5 pb-5 sm:px-7 sm:pb-7">
        <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
          Single-Command Install
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Add the full source via shadcn registry—customize every node,
          variant, and upload adapter.
        </p>
        <p className="mt-2.5 truncate rounded-md border border-border/70 bg-muted/40 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
          {installCmd}
        </p>
      </div>
    </BentoPanel>
  )
}

const TYPING_SAMPLE = "const editor = createEditor({ nodes })"

const FRAME_BAR_HEIGHTS = [
  22, 26, 19, 28, 24, 31, 20, 25, 29, 21, 27, 23, 33, 20, 26, 24, 30, 22,
] as const

function PerformancePanel({ reducedMotion }: { reducedMotion: boolean }) {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % TYPING_SAMPLE.length)
    }, 110)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const activeBar = reducedMotion
    ? FRAME_BAR_HEIGHTS.length - 1
    : tick % FRAME_BAR_HEIGHTS.length
  const typedText = reducedMotion
    ? TYPING_SAMPLE
    : TYPING_SAMPLE.slice(0, tick + 1)

  return (
    <BentoPanel className="lg:col-span-12">
      {/* Subtle horizontal hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:100%_28px] opacity-25"
      />

      <div className="relative z-10 grid gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
        {/* Left copy */}
        <div className="min-w-0 lg:col-span-5">
          <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Zero-Latency Typing
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Lexical reconciles edits directly on the DOM instead of re-rendering
            React on every keystroke—keeping input crisp even in long documents
            with code blocks and embeds.
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              "Direct DOM Reconciler",
              "Zero Re-render / Keystroke",
              "Lazy Shiki Loading",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-md border border-border/80 bg-muted/40 px-2 py-1 font-mono text-[10px] font-medium text-muted-foreground"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Right frame-time & typing visualizer */}
        <div className="min-w-0 lg:col-span-7">
          <div className="min-w-0 overflow-hidden rounded-xl border border-border/80 bg-background/90 p-4 shadow-sm backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                <Zap className="size-3.5 text-[#3847ff] dark:text-[#8e98ff]" />
                <span>Keystroke → Paint</span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                16.6ms frame budget
              </span>
            </div>

            {/* Frame-time bar chart */}
            <div
              aria-hidden="true"
              className="relative mt-4 flex h-20 items-end gap-1.5 border-b border-border/70 pb-1"
            >
              {/* 16.6ms threshold dashed line */}
              <div className="pointer-events-none absolute inset-x-0 top-2 border-t border-dashed border-border" />
              {FRAME_BAR_HEIGHTS.map((height, index) => {
                const isActive = index === activeBar
                return (
                  <div
                    key={index}
                    className={cn(
                      "min-w-0 flex-1 rounded-t-sm transition-colors duration-150",
                      isActive
                        ? "bg-[#3847ff] shadow-[0_0_12px_rgba(56,71,255,0.45)]"
                        : "bg-muted-foreground/25"
                    )}
                    style={{ height: `${height}%` }}
                  />
                )
              })}
            </div>

            {/* Live typing strip */}
            <div className="mt-3 flex h-9 min-w-0 items-center overflow-hidden rounded-lg border border-border/70 bg-muted/35 px-3 font-mono text-xs text-foreground">
              <span className="min-w-0 truncate whitespace-nowrap">
                {typedText}
              </span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-3.5 w-[2px] shrink-0 bg-[#3847ff]"
              />
            </div>
          </div>
        </div>
      </div>
    </BentoPanel>
  )
}

export function EditorBentoGrid({
  installCmd,
  copied,
  onCopyCommand,
  className,
}: EditorBentoGridProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className={cn("grid grid-cols-1 gap-4 lg:grid-cols-12", className)}>
      <ModulesPanel reducedMotion={reducedMotion} />
      <OutputPanel reducedMotion={reducedMotion} />
      <InstallPanel
        installCmd={installCmd}
        copied={copied}
        onCopyCommand={onCopyCommand}
        reducedMotion={reducedMotion}
      />
      <PerformancePanel reducedMotion={reducedMotion} />
    </div>
  )
}
