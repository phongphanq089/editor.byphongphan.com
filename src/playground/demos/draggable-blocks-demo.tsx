import { CodeNode } from "@lexical/code"
import { ListItemNode, ListNode } from "@lexical/list"
import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import {
  $createHeadingNode,
  $createQuoteNode,
  HeadingNode,
  QuoteNode,
} from "@lexical/rich-text"
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  defineExtension,
} from "lexical"
import { useMemo, useState } from "react"

import { lexicalTheme } from "@/registry/editor/core/theme"
import { ContentEditable } from "@/registry/editor/plugins/content-editable"
import { DraggableBlockPlugin } from "@/registry/editor/plugins/draggable-block-plugin"

export function DraggableBlocksDemo() {
  const [anchorElem, setAnchorElem] = useState<HTMLDivElement | null>(null)

  const app = useMemo(
    () =>
      defineExtension({
        name: "@byphongphan/demo-draggable-blocks",
        namespace: "demo-draggable-blocks",
        theme: lexicalTheme,
        nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode],
        $initialEditorState: () => {
          $getRoot().append(
            $createHeadingNode("h3").append(
              $createTextNode("Hover any block on the left")
            ),
            $createParagraphNode().append(
              $createTextNode(
                "Grab the grip handle to reorder blocks, or click + to insert a paragraph."
              )
            ),
            $createQuoteNode().append(
              $createTextNode(
                "Click the grip icon for Duplicate, Move, Turn into, and Delete."
              )
            )
          )
        },
      }),
    []
  )

  return (
    <LexicalExtensionComposer extension={app} contentEditable={null}>
      <div className="relative flex-1" ref={setAnchorElem}>
        <ContentEditable draggable minHeight={200} />
        <DraggableBlockPlugin anchorElem={anchorElem} />
      </div>
    </LexicalExtensionComposer>
  )
}
