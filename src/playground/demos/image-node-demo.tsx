import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import { HeadingNode } from "@lexical/rich-text"
import { $getRoot, defineExtension } from "lexical"
import { useMemo } from "react"

import { lexicalTheme } from "@/registry/editor/core/theme"
import { $createImageNode, ImageNode } from "@/registry/editor/nodes/image-node"
import { ContentEditable } from "@/registry/editor/plugins/content-editable"

export function ImageNodeDemo() {
  const app = useMemo(
    () =>
      defineExtension({
        name: "@byphongphan/demo-image-node",
        namespace: "demo-image-node",
        theme: lexicalTheme,
        nodes: [HeadingNode, ImageNode],
        $initialEditorState: () => {
          $getRoot().append(
            $createImageNode({
              src: "/hero-editor.jpg",
              altText: "Editor preview",
              caption: "Hover the image to Edit or Delete",
              width: 600,
              align: "center",
            })
          )
        },
      }),
    []
  )

  return (
    <LexicalExtensionComposer extension={app} contentEditable={null}>
      <div className="relative flex-1">
        <ContentEditable draggable={false} minHeight={200} />
      </div>
    </LexicalExtensionComposer>
  )
}
