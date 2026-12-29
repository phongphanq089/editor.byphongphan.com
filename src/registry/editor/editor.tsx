import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import { defineExtension } from "lexical"
import { type ReactNode, useMemo, useState } from "react"

import { EditorStatusBar } from "./components/editor-status-bar"
import { EditorAdapterProvider } from "./context/editor-adapter-context"
import { BASIC_EDITOR_NODES } from "./core/nodes"
import { lexicalTheme } from "./core/theme"
import { BlockBreakoutPlugin } from "./plugins/block-breakout-plugin"
import { CodeCollapsePlugin } from "./plugins/code-collapse-plugin"
import { ContentEditable } from "./plugins/content-editable"
import { DraggableBlockPlugin } from "./plugins/draggable-block-plugin"
import { EditorPlugins } from "./plugins/editor-plugins"
import {
  AlignmentControls,
  BlockTypeControls,
  CodeLanguageControls,
  EditorToolbar,
  FontSizeControls,
  HistoryControls,
  InlineFormatControls,
  InsertMenu,
  ToolbarSeparator,
} from "./plugins/toolbar"
import type { EditorChangeData, EditorProps, EditorVariant } from "./type"
import { cn } from "./utils/cn"
import { resolveInitialLexicalState } from "./utils/serialize"

export function Editor({
  variant = "default",
  value,
  defaultValue,
  onChange,
  onReady,
  placeholder = "Start writing... (supports Markdown shortcuts like # Heading, **bold**, - list)",
  readOnly = false,
  autoFocus = false,
  features,
  onUploadImage,
  renderMediaPicker,
  documentId,
  onSave,
  className,
  contentClassName,
  minHeight = 320,
  namespace = "byphongphan-editor",
  header,
}: EditorProps) {
  const [stats, setStats] = useState<EditorChangeData | null>(null)
  const [floatingAnchorElem, setFloatingAnchorElem] =
    useState<HTMLDivElement | null>(null)

  const showToolbar =
    features?.toolbar ?? (variant === "default" || variant === "basic")
  const showStatusBar = features?.statusBar ?? variant === "default"
  const enableHistory = features?.history ?? true
  const enableMarkdown = features?.markdown ?? true
  const enableAutoFocus = features?.autoFocus ?? autoFocus
  const enableDraggableBlock = !readOnly && (features?.draggableBlock ?? true)

  // Lexical reads `app` once per mount (use `key` on <Editor /> if you need to reset it).
  const app = useMemo(
    () =>
      defineExtension({
        name: "@byphongphan/editor",
        namespace,
        theme: lexicalTheme,
        nodes: [...BASIC_EDITOR_NODES],
        editable: !readOnly,
        $initialEditorState: resolveInitialLexicalState(value ?? defaultValue),
        onError(error: Error) {
          console.error("[LexicalEditor]", error)
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [namespace]
  )

  return (
    <EditorAdapterProvider
      onUploadImage={onUploadImage}
      renderMediaPicker={renderMediaPicker}
    >
      <LexicalExtensionComposer extension={app} contentEditable={null}>
        <EditorWrapper variant={variant} className={className}>
          {showToolbar && !readOnly && (
            <EditorToolbar>
              <HistoryControls />
              <ToolbarSeparator />
              <BlockTypeControls />
              <CodeLanguageControls />
              <FontSizeControls />
              <ToolbarSeparator />
              <InlineFormatControls />
              <ToolbarSeparator />
              <AlignmentControls />
              <ToolbarSeparator />
              <InsertMenu />
            </EditorToolbar>
          )}

          <EditorCanvas header={header} anchorRef={setFloatingAnchorElem}>
            <ContentEditable
              placeholder={placeholder}
              minHeight={minHeight}
              draggable={enableDraggableBlock}
              className={contentClassName}
            />
            <BlockBreakoutPlugin />
            <CodeCollapsePlugin />
            {enableDraggableBlock && (
              <DraggableBlockPlugin anchorElem={floatingAnchorElem} />
            )}
          </EditorCanvas>

          {showStatusBar && (
            <EditorStatusBar
              stats={stats}
              documentId={documentId}
              onSave={onSave}
            />
          )}

          <EditorPlugins
            readOnly={readOnly}
            enableHistory={enableHistory}
            enableMarkdown={enableMarkdown}
            enableAutoFocus={enableAutoFocus}
            onChange={onChange}
            onReady={onReady}
            onStatsChange={setStats}
          />
        </EditorWrapper>
      </LexicalExtensionComposer>
    </EditorAdapterProvider>
  )
}

function EditorCanvas({
  header,
  anchorRef,
  children,
}: {
  header?: ReactNode
  anchorRef?: (node: HTMLDivElement | null) => void
  children: ReactNode
}) {
  return (
    <div className="relative min-h-0 flex-1 overflow-y-auto">
      {header}
      <div className="relative" ref={anchorRef}>
        {children}
      </div>
    </div>
  )
}

function EditorWrapper({
  variant,
  className,
  children,
}: {
  variant: EditorVariant
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 flex-col overflow-x-clip",
        variant === "frameless"
          ? "bg-transparent"
          : "rounded-xl border border-border/70 bg-background/60",
        className
      )}
    >
      {children}
    </div>
  )
}
