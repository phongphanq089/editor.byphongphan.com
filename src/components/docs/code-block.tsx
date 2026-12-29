import {
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLanguage,
  CodeBlock as CodeBlockRoot,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { cn } from "@/lib/utils"

type CodeBlockProps = {
  code: string
  language?: string
  filename?: string
  className?: string
}

export function CodeBlock({
  code,
  language,
  filename,
  className,
}: CodeBlockProps) {
  return (
    <CodeBlockRoot
      code={code.trim()}
      language={language}
      className={cn("my-5", className)}
    >
      <CodeBlockHeader>
        {filename ? <CodeBlockTitle>{filename}</CodeBlockTitle> : null}
        {language ? <CodeBlockLanguage /> : null}
        <CodeBlockCopyButton className="ml-auto" />
      </CodeBlockHeader>
    </CodeBlockRoot>
  )
}
