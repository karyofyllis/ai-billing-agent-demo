import { tool } from "ai"
import { z } from "zod"
import { CustomerId } from "@/lib/auth/customer"
import { getCustomer, getInvoices } from "@/lib/billing/billing-service"

// The customer id is bound by the server, the model never sees or sets it
export const buildBillingTools = (customerId: CustomerId) => {
  return {
    getMyAccount: tool({
      description: "Get the logged-in customer's profile and plan.",
      inputSchema: z.object({}),
      execute: async () => {
        const customer = getCustomer(customerId)

        if (!customer) return { error: "Customer not found" }

        return {
          name: customer.name,
          phone: customer.phone,
          plan: customer.plan,
        }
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
