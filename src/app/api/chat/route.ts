import {
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
} from "ai"
import { getBillingAgentSettings } from "@/lib/agent/billing-agent"
import { parseChatRequest } from "@/lib/agent/chat-request"
import { getCurrentCustomerId } from "@/lib/auth/current-customer"

// Internal error text stays in the server logs, the client gets a generic message
const handleStreamError = (error: unknown) => {
  console.error("[api/chat]", error)

  return "Something went wrong. Please try again."
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const customerId = await getCurrentCustomerId()
  const settings = getBillingAgentSettings(customerId)

  const request = await parseChatRequest(body, settings.tools)

  if (!request.success)
    return Response.json({ error: request.error }, { status: 400 })

  const result = streamText({
    ...settings,
    messages: request.messages,
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: handleStreamError,
    }),
  })
}
