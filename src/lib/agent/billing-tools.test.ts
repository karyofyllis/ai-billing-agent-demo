import { describe, expect, it } from "vitest"
import { buildBillingTools } from "./billing-tools"

const EXECUTION_OPTIONS = { toolCallId: "test", messages: [], context: {} }

describe("getMyAccount", () => {
  it("returns the profile without the customer id", async () => {
    const { getMyAccount } = buildBillingTools("c1")

    const account = await getMyAccount.execute?.({}, EXECUTION_OPTIONS)

    expect(account).toEqual({
      name: "Maria Papadopoulou",
      phone: "+306900000001",
      plan: "Unlimited 25",
    })
    expect(JSON.stringify(account)).not.toContain("c1")
  })
})
