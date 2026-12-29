import {
  $createListItemNode,
  $createListNode,
  ListItemNode,
  ListNode,
} from "@lexical/list"
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin"
import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import { ListPlugin } from "@lexical/react/LexicalListPlugin"
import { CodeNode } from "@lexical/code"
import { HeadingNode, QuoteNode } from "@lexical/rich-text"
import { $createTextNode, $getRoot, defineExtension } from "lexical"
import { useMemo } from "react"

import { lexicalTheme } from "@/registry/editor/core/theme"
import { ContentEditable } from "@/registry/editor/plugins/content-editable"
import {
  BlockTypeControls,
  EditorToolbar,
} from "@/registry/editor/plugins/toolbar"

export function ChecklistDemo() {
  const app = useMemo(
    () =>
      defineExtension({
        name: "@byphongphan/demo-checklist",
        namespace: "demo-checklist",
        theme: lexicalTheme,
        nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode],
        $initialEditorState: () => {
          const checklist = $createListNode("check")
          checklist.append(
            $createListItemNode(true).append(
              $createTextNode("Install editor registry block")
            ),
            $createListItemNode(false).append(
              $createTextNode("Click a checkbox to toggle completion")
            ),
            $createListItemNode(false).append(
              $createTextNode("Switch between Bullet, Numbered, and Check List")
            )
          )
          $getRoot().append(checklist)
        },
      }),
    []
  )

  return (
    <LexicalExtensionComposer extension={app} contentEditable={null}>
      <div className="flex flex-1 flex-col">
        <EditorToolbar>
          <BlockTypeControls />
        </EditorToolbar>
        <div className="relative flex-1">
          <ContentEditable draggable={false} minHeight={200} />
          <ListPlugin />
          <CheckListPlugin />
        </div>
      </div>
    </LexicalExtensionComposer>
  )
}
