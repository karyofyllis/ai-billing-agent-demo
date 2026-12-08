import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  UIMessage,
} from "ai"
import { getBillingAgentSettings } from "@/lib/agent/billing-agent"
import { getCurrentCustomerId } from "@/lib/auth/current-customer"

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()
  const customerId = await getCurrentCustomerId()

  const result = streamText({
    ...getBillingAgentSettings(customerId),
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
