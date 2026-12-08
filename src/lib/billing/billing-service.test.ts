import { describe, expect, it } from "vitest"
import { getCustomer, getInvoices } from "./billing-service"

describe("getCustomer", () => {
  it("returns an existing customer", () => {
    const customer = getCustomer("c1")

    expect(customer).toMatchObject({ id: "c1", plan: "Unlimited 25" })
  })

  it("returns null for an unknown customer", () => {
    expect(getCustomer("nope")).toBeNull()
  })
})

describe("getInvoices", () => {
  it("returns invoices oldest first", () => {
    const invoices = getInvoices("c1")

    expect(invoices.map((i) => i.month)).toEqual(["2026-10", "2026-11"])
    expect(invoices[1].amount).toBe(37)
    expect(invoices[1].items).toContainEqual({
      label: "Roaming (Italy)",
      amount: 12,
    })
  })

  it("limits the result to the last N invoices", () => {
    const invoices = getInvoices("c1", 1)

    expect(invoices).toHaveLength(1)
    expect(invoices[0].month).toBe("2026-11")
  })

  it("returns an empty array for an unknown customer", () => {
    expect(getInvoices("nope")).toEqual([])
  })

  it.each(["constructor", "__proto__", "toString"])(
    "returns an empty array for the Object property %j",
    (id) => {
      expect(getInvoices(id)).toEqual([])
    }
  )

  it("returns an empty array when lastN is 0", () => {
    expect(getInvoices("c1", 0)).toEqual([])
  })
})
