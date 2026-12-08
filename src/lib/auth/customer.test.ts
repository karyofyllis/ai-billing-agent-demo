import { describe, expect, it } from "vitest"
import { DEFAULT_CUSTOMER_ID, parseCustomerId } from "./customer"

describe("parseCustomerId", () => {
  it("accepts a known customer id", () => {
    expect(parseCustomerId("c2")).toBe("c2")
  })

  it.each([undefined, "", "c3", "C1", "constructor", "__proto__"])(
    "falls back to the default for %j",
    (value) => {
      expect(parseCustomerId(value)).toBe(DEFAULT_CUSTOMER_ID)
    }
  )
})
