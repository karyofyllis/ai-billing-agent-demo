import { getToolName, isToolUIPart, UIMessage } from "ai"
import { Badge } from "@/components/ui/badge"
import { Markdown } from "@/components/chat/markdown"
import { cn } from "@/lib/utils"

export interface IChatMessageProps {
  message: UIMessage
}

export function ChatMessage({ message }: IChatMessageProps) {
  const isUser = message.role === "user"

  const toolNames = [
    ...new Set(message.parts.filter(isToolUIPart).map((p) => getToolName(p))),
  ]

  const text = message.parts
    .filter((p) => p.type === "text")
    .map((p) => p.text)
    .join("\n\n")

  return (
    <div
      className={cn(
        "flex flex-col gap-1.5",
        isUser ? "items-end" : "items-start"
      )}
    >
      {toolNames.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {toolNames.map((name) => (
            <Badge key={name} variant="outline">
              {name}
            </Badge>
          ))}
        </div>
      )}

      {text && (
        <div
          className={cn(
            "max-w-[85%] rounded-2xl px-3.5 py-2",
            isUser
              ? "bg-primary whitespace-pre-wrap text-primary-foreground"
              : "bg-muted"
          )}
        >
          {isUser ? text : <Markdown text={text} />}
        </div>
      )}
    </div>
  )
}
