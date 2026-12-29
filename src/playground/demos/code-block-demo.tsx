import { $createCodeNode, CodeHighlightNode, CodeNode } from "@lexical/code"
import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  defineExtension,
} from "lexical"
import { useMemo } from "react"

import { lexicalTheme } from "@/registry/editor/core/theme"
import { CodeCollapsePlugin } from "@/registry/editor/plugins/code-collapse-plugin"
import { CodeHighlightPlugin } from "@/registry/editor/plugins/code-highlight-plugin"
import { ContentEditable } from "@/registry/editor/plugins/content-editable"
import {
  CodeLanguageControls,
  EditorToolbar,
} from "@/registry/editor/plugins/toolbar"

const SAMPLE_CODE = `export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B"
  const units = ["B", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return \`\${(bytes / 1024 ** i).toFixed(1)} \${units[i]}\`
}`

export function CodeBlockDemo() {
  const app = useMemo(
    () =>
      defineExtension({
        name: "@byphongphan/demo-code-block",
        namespace: "demo-code-block",
        theme: lexicalTheme,
        nodes: [CodeNode, CodeHighlightNode],
        $initialEditorState: () => {
          const code = $createCodeNode("typescript")
          code.append($createTextNode(SAMPLE_CODE))
          $getRoot().append(
            $createParagraphNode().append(
              $createTextNode("Switch language from the toolbar or edit code:")
            ),
            code
          )
        },
      }),
    []
  )

  return (
    <LexicalExtensionComposer extension={app} contentEditable={null}>
      <div className="flex flex-1 flex-col">
        <EditorToolbar>
          <CodeLanguageControls />
        </EditorToolbar>
        <div className="relative flex-1">
          <ContentEditable draggable={false} minHeight={200} />
          <CodeHighlightPlugin />
          <CodeCollapsePlugin />
        </div>
      </div>
    </LexicalExtensionComposer>
  )
}
