import { useEffect, useRef } from "react"
import { ChatStatus, UIMessage } from "ai"
import { CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ChatMessage } from "@/components/chat/chat-message"
import { ChatSuggestions } from "@/components/chat/chat-suggestions"

export interface IChatMessageListProps {
  messages: UIMessage[]
  status: ChatStatus
  error?: Error
  onSuggestionSelect: (text: string) => void
}

export function ChatMessageList({
  messages,
  status,
  error,
  onSuggestionSelect,
}: IChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  const isEmpty = messages.length === 0

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" })
  }, [messages, status])

  return (
    <CardContent className="min-h-0 flex-1">
      <ScrollArea className="h-full">
        <div className="flex flex-col gap-4 pr-3">
          {isEmpty && <ChatSuggestions onSelect={onSuggestionSelect} />}

          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}

          {status === "submitted" && (
            <p className="text-muted-foreground">Thinking...</p>
          )}

          {error && (
            <p className="text-destructive">
              Something went wrong. Please try again.
            </p>
          )}

          <div ref={bottomRef} />
        </div>
      </ScrollArea>
    </CardContent>
  )
}
