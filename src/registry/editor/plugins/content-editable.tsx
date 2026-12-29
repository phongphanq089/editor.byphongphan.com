import { ContentEditable as LexicalContentEditable } from "@lexical/react/LexicalContentEditable"
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary"
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin"

import { cn } from "../utils/cn"

interface ContentEditableProps {
  placeholder?: string
  minHeight?: string | number
  draggable?: boolean
  className?: string
}

export function ContentEditable({
  placeholder = "Start writing... (supports Markdown shortcuts like # Heading, **bold**, - list)",
  minHeight = 320,
  draggable = true,
  className,
}: ContentEditableProps) {
  const minHeightStyle =
    typeof minHeight === "number" ? `${minHeight}px` : minHeight

  return (
    <RichTextPlugin
      contentEditable={
        <LexicalContentEditable
          aria-placeholder={placeholder}
          placeholder={
            <div
              className={cn(
                "pointer-events-none absolute top-4 right-4 text-sm text-muted-foreground/60 select-none sm:top-5",
                draggable ? "left-12 sm:left-14" : "left-4 sm:left-6"
              )}
            >
              {placeholder}
            </div>
          }
          style={{ minHeight: minHeightStyle }}
          className={cn(
            "py-4 pr-4 text-sm text-foreground outline-none focus:outline-none sm:py-5 sm:pr-6",
            "[&_hr]:my-6 [&_hr]:cursor-pointer [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-border",
            "[&_hr.selected]:rounded-[2px] [&_hr.selected]:outline-2 [&_hr.selected]:outline-offset-2 [&_hr.selected]:outline-primary",
            draggable ? "pl-12 sm:pl-14" : "pl-4 sm:pl-6",
            className
          )}
        />
      }
      ErrorBoundary={LexicalErrorBoundary}
    />
  )
}
