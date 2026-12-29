import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import { HeadingNode } from "@lexical/rich-text"
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  defineExtension,
} from "lexical"
import { useMemo } from "react"

import { lexicalTheme } from "@/registry/editor/core/theme"
import {
  $createCollapsibleContainerNode,
  $createCollapsibleContentNode,
  $createCollapsibleTitleNode,
  CollapsibleContainerNode,
  CollapsibleContentNode,
  CollapsibleTitleNode,
} from "@/registry/editor/nodes/collapsible-node"
import { BlockBreakoutPlugin } from "@/registry/editor/plugins/block-breakout-plugin"
import { ContentEditable } from "@/registry/editor/plugins/content-editable"

export function CollapsibleDemo() {
  const app = useMemo(
    () =>
      defineExtension({
        name: "@byphongphan/demo-collapsible",
        namespace: "demo-collapsible",
        theme: lexicalTheme,
        nodes: [
          HeadingNode,
          CollapsibleContainerNode,
          CollapsibleTitleNode,
          CollapsibleContentNode,
        ],
        $initialEditorState: () => {
          const container = $createCollapsibleContainerNode()
          const title = $createCollapsibleTitleNode().append(
            $createTextNode("Click to toggle section")
          )
          const content = $createCollapsibleContentNode().append(
            $createParagraphNode().append(
              $createTextNode(
                "CollapsibleContainerNode renders a native <details> disclosure block. Press Ctrl/Cmd+Enter to break out below."
              )
            )
          )
          container.append(title, content)
          $getRoot().append(container, $createParagraphNode())
        },
      }),
    []
  )

  return (
    <LexicalExtensionComposer extension={app} contentEditable={null}>
      <div className="relative flex-1">
        <ContentEditable draggable={false} minHeight={200} />
        <BlockBreakoutPlugin />
      </div>
    </LexicalExtensionComposer>
  )
}
