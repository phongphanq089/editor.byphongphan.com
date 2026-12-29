import type { EditorThemeClasses } from "lexical"

const CHECKLIST_ITEM_BASE =
  "relative list-none pl-6 outline-none cursor-pointer before:content-[''] before:absolute before:left-0 before:top-[0.35rem] before:size-4 before:rounded-[0.25rem] before:border"

/**
 * Maps Lexical's internal node/format keys to Tailwind CSS utility classes.
 * Lexical applies these classes directly to the DOM elements it renders.
 */
export const lexicalTheme: EditorThemeClasses = {
  paragraph: "mb-2.5 leading-7 last:mb-0",
  quote: "my-3 border-l-2 border-primary/50 pl-4 italic text-muted-foreground",
  heading: {
    h1: "mt-5 mb-2.5 text-2xl font-bold tracking-tight text-foreground first:mt-0",
    h2: "mt-4 mb-2 text-xl font-semibold tracking-tight text-foreground first:mt-0",
    h3: "mt-3.5 mb-1.5 text-lg font-semibold text-foreground first:mt-0",
  },
  list: {
    nested: {
      listitem: "list-none",
    },
    ol: "my-2.5 ml-5 list-decimal space-y-1",
    ul: "my-2.5 ml-5 list-disc space-y-1",
    listitem: "leading-7",
    listitemUnchecked: `${CHECKLIST_ITEM_BASE} before:border-border before:bg-transparent`,
    listitemChecked: `${CHECKLIST_ITEM_BASE} line-through opacity-65 before:border-primary before:bg-primary after:content-[''] after:absolute after:left-[0.34rem] after:top-[0.5rem] after:h-[0.55rem] after:w-[0.32rem] after:rotate-45 after:border-r-2 after:border-b-2 after:border-primary-foreground`,
  },
  link: "font-medium text-primary underline underline-offset-4 hover:opacity-80",
  code: [
    "my-3 block overflow-x-auto rounded-lg border border-border/70 bg-muted/50 px-4 py-3 text-xs leading-relaxed text-foreground",
    "[&[data-gutter]]:relative [&[data-gutter]]:pl-[3.25rem] [tab-size:2]",
    "[&[data-gutter]]:before:content-[attr(data-gutter)] [&[data-gutter]]:before:absolute [&[data-gutter]]:before:inset-y-3 [&[data-gutter]]:before:left-0 [&[data-gutter]]:before:w-10 [&[data-gutter]]:before:border-r [&[data-gutter]]:before:border-border [&[data-gutter]]:before:pr-2.5 [&[data-gutter]]:before:text-right [&[data-gutter]]:before:whitespace-pre-wrap [&[data-gutter]]:before:text-muted-foreground/60 [&[data-gutter]]:before:select-none",
    "data-[collapsed=true]:max-h-[260px] data-[collapsed=true]:overflow-hidden data-[collapsed=true]:pb-9 data-[collapsed=true]:[mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)]",
  ].join(" "),
  text: {
    bold: "font-semibold text-foreground",
    italic: "italic",
    underline: "underline underline-offset-2",
    strikethrough: "line-through text-muted-foreground",
    underlineStrikethrough: "underline line-through",
    code: "rounded bg-muted px-1.5 py-0.5  text-[0.85em] text-foreground",
  },
}
