import { tool } from "ai"
import { z } from "zod"
import { getCustomer, getInvoices } from "@/lib/billing/billing-service"

// The customer id is bound by the server, the model never sees or sets it
export const buildBillingTools = (customerId: string) => {
  return {
    getMyAccount: tool({
      description: "Get the logged-in customer's profile and plan.",
      inputSchema: z.object({}),
      execute: async () => {
        const customer = getCustomer(customerId)

        if (!customer) return { error: "Customer not found" }

        return customer
      },
    }),

    getMyInvoices: tool({
      description:
        "Get the logged-in customer's last N invoices, oldest first, with line items.",
      inputSchema: z.object({
        lastN: z
          .number()
          .int()
          .min(1)
          .max(12)
          .default(3)
          .describe("How many of the most recent invoices to return"),
      }),
      execute: async ({ lastN }) => {
        return { invoices: getInvoices(customerId, lastN) }
      },
    }),
  }
}
