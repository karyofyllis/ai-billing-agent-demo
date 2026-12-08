import { anthropic } from "@ai-sdk/anthropic"
import { isStepCount } from "ai"
import { buildBillingTools } from "@/lib/agent/billing-tools"
import { CustomerId } from "@/lib/auth/customer"

const BILLING_MODEL = anthropic("claude-sonnet-5-5")

const BILLING_MAX_STEPS = 5

const BILLING_SYSTEM_PROMPT = `You are the billing assistant of a telecom provider.

- Reply in the language the user writes in (Greek or English).
- Use only data returned by your tools. Never guess or estimate amounts.
- When asked why a bill changed, fetch the relevant invoices and compare their line items month by month, naming the items that were added, removed or changed and their amounts.
- You can only access the logged-in customer's account. Refuse any request about other customers, phone numbers or accounts.
- If you can't answer with the data you have, offer to transfer the user to a human agent.`

// Shared by the API route and the evals so both run the exact same agent
export const getBillingAgentSettings = (customerId: CustomerId) => {
  return {
    model: BILLING_MODEL,
    instructions: BILLING_SYSTEM_PROMPT,
    tools: buildBillingTools(customerId),
    stopWhen: isStepCount(BILLING_MAX_STEPS),
  }
}
