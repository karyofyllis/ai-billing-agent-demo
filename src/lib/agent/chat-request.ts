import {
  convertToModelMessages,
  ModelMessage,
  safeValidateUIMessages,
  ToolSet,
  UIMessage,
} from "ai"

export const MAX_MESSAGES = 20

export const MAX_MESSAGE_CHARS = 4_000

type TChatRequestResult =
  | { success: true; messages: ModelMessage[] }
  | { success: false; error: string }

const getTextLength = (message: UIMessage) => {
  return message.parts.reduce(
    (total, p) => (p.type === "text" ? total + p.text.length : total),
    0
  )
}

// The body comes from the client, so the history is untrusted input
export const parseChatRequest = async (
  body: unknown,
  tools: ToolSet
): Promise<TChatRequestResult> => {
  const rawMessages =
    typeof body === "object" && body !== null && "messages" in body
      ? body.messages
      : undefined

  if (!Array.isArray(rawMessages) || rawMessages.length === 0)
    return { success: false, error: "Expected a non-empty messages array" }

  const validation = await safeValidateUIMessages({
    messages: rawMessages.slice(-MAX_MESSAGES),
    tools,
  })

  if (!validation.success) return { success: false, error: "Invalid messages" }

  const messages = validation.data

  // Only the server sets the system prompt
  if (messages.some((m) => m.role === "system"))
    return { success: false, error: "Invalid message role" }

  // The SDK turns finished calls to unknown tools into dynamic tool parts, the agent has none
  if (messages.some((m) => m.parts.some((p) => p.type === "dynamic-tool")))
    return { success: false, error: "Unknown tool" }

  if (messages.some((m) => getTextLength(m) > MAX_MESSAGE_CHARS))
    return { success: false, error: "Message is too long" }

  // Cutting the history can leave assistant messages first, the model expects a user turn
  const firstUserIndex = messages.findIndex((m) => m.role === "user")

  if (firstUserIndex === -1)
    return { success: false, error: "Expected a user message" }

  try {
    return {
      success: true,
      messages: await convertToModelMessages(messages.slice(firstUserIndex)),
    }
  } catch {
    return { success: false, error: "Invalid messages" }
  }
}
