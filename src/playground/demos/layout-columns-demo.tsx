import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import { $createHeadingNode, HeadingNode } from "@lexical/rich-text"
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  defineExtension,
} from "lexical"
import { useMemo } from "react"

import { lexicalTheme } from "@/registry/editor/core/theme"
import {
  $createLayoutContainerNode,
  $createLayoutItemNode,
  LayoutContainerNode,
  LayoutItemNode,
} from "@/registry/editor/nodes/layout-node"
import { BlockBreakoutPlugin } from "@/registry/editor/plugins/block-breakout-plugin"
import { ContentEditable } from "@/registry/editor/plugins/content-editable"

export function LayoutColumnsDemo() {
  const app = useMemo(
    () =>
      defineExtension({
        name: "@byphongphan/demo-layout-columns",
        namespace: "demo-layout-columns",
        theme: lexicalTheme,
        nodes: [HeadingNode, LayoutContainerNode, LayoutItemNode],
        $initialEditorState: () => {
          const layout = $createLayoutContainerNode("1fr 1fr")
          const left = $createLayoutItemNode().append(
            $createHeadingNode("h3").append($createTextNode("Left Column")),
            $createParagraphNode().append(
              $createTextNode("Edit independently inside each column.")
            )
          )
          const right = $createLayoutItemNode().append(
            $createHeadingNode("h3").append($createTextNode("Right Column")),
            $createParagraphNode().append(
              $createTextNode("Collapses to 1 column on mobile screens.")
            )
          )
          layout.append(left, right)
          $getRoot().append(layout)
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
