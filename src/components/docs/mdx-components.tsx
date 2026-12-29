import type { MDXComponents } from "mdx/types"
import { type ComponentProps, type ReactElement, isValidElement } from "react"

import { CodeBlock } from "@/components/docs/code-block"
import { cn } from "@/lib/utils"

type CodeChildProps = {
  className?: string
  children?: unknown
}

function extractFencedCode(children: unknown): {
  code: string
  language?: string
} | null {
  if (!isValidElement(children)) return null

  const props = (children as ReactElement<CodeChildProps>).props
  if (typeof props.children !== "string") return null

  const match =
    typeof props.className === "string"
      ? props.className.match(/language-([a-zA-Z0-9_-]+)/)
      : null

  return {
    code: props.children,
    language: match?.[1],
  }
}

export const mdxComponents: MDXComponents = {
  h2: ({ className, ...props }: ComponentProps<"h2">) => (
    <h2
      className={cn(
        "mt-8 scroll-mt-20 border-t border-border/60 pt-8 text-xl font-semibold tracking-tight text-foreground first:mt-2 first:border-t-0 first:pt-0",
        className
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: ComponentProps<"h3">) => (
    <h3
      className={cn(
        "mt-6 scroll-mt-20 text-base font-semibold tracking-tight text-foreground",
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: ComponentProps<"p">) => (
    <p
      className={cn("mt-3 leading-7 text-foreground/85 first:mt-0", className)}
      {...props}
    />
  ),
  ul: ({ className, ...props }: ComponentProps<"ul">) => (
    <ul
      className={cn(
        "mt-3 list-disc space-y-2 pl-5 text-foreground/85",
        className
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: ComponentProps<"ol">) => (
    <ol
      className={cn(
        "mt-3 list-decimal space-y-2 pl-5 text-foreground/85",
        className
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentProps<"li">) => (
    <li className={cn("leading-7", className)} {...props} />
  ),
  strong: ({ className, ...props }: ComponentProps<"strong">) => (
    <strong
      className={cn("font-medium text-foreground", className)}
      {...props}
    />
  ),
  code: ({ className, ...props }: ComponentProps<"code">) => (
    <code
      className={cn(
        "rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground",
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, children, ...props }: ComponentProps<"pre">) => {
    const fenced = extractFencedCode(children)
    if (fenced) {
      return (
        <CodeBlock
          code={fenced.code}
          language={fenced.language}
          className={className}
        />
      )
    }

    return (
      <pre
        className={cn(
          "my-5 overflow-x-auto rounded-lg border border-border bg-muted/35 p-4 font-mono text-[13px] leading-6 text-foreground",
          className
        )}
        {...props}
      >
        {children}
      </pre>
    )
  },
  hr: ({ className, ...props }: ComponentProps<"hr">) => (
    <hr className={cn("my-8 border-border/60", className)} {...props} />
  ),
  a: ({ className, ...props }: ComponentProps<"a">) => (
    <a
      className={cn(
        "font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground",
        className
      )}
      {...props}
    />
  ),
}
