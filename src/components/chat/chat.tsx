"use client"

import { useState } from "react"
import { useChat } from "@ai-sdk/react"
import { Card } from "@/components/ui/card"
import { ChatComposer } from "@/components/chat/chat-composer"
import { ChatHeader } from "@/components/chat/chat-header"
import { ChatMessageList } from "@/components/chat/chat-message-list"
import { CUSTOMER_COOKIE } from "@/lib/auth/customer"

export interface IChatProps {
  initialCustomerId: string
}

export function Chat({ initialCustomerId }: IChatProps) {
  const [customerId, setCustomerId] = useState(initialCustomerId)
  const { messages, sendMessage, setMessages, status, error } = useChat()

  const inProgress = status === "submitted" || status === "streaming"

  const handleSend = (text: string) => {
    if (!text.trim() || inProgress) return

    sendMessage({ text })
  }

  const handleCustomerChange = (id: string) => {
    document.cookie = `${CUSTOMER_COOKIE}=${id}; path=/; samesite=lax`
    setCustomerId(id)
    setMessages([])
  }

  return (
    <div className="flex h-svh justify-center p-4">
      <Card className="h-full w-full max-w-2xl">
        <ChatHeader
          customerId={customerId}
          onCustomerChange={handleCustomerChange}
          disabled={inProgress}
        />
        <ChatMessageList
          messages={messages}
          status={status}
          error={error}
          onSuggestionSelect={handleSend}
        />
        <ChatComposer onSend={handleSend} disabled={inProgress} />
      </Card>
    </div>
  )
}
