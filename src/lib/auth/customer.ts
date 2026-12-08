// Simulated auth: the logged-in customer is whatever the customerId cookie says
export const CUSTOMER_COOKIE = "customerId"

export const CUSTOMER_IDS = ["c1", "c2"] as const

export type CustomerId = (typeof CUSTOMER_IDS)[number]

export const DEFAULT_CUSTOMER_ID: CustomerId = "c1"

export const isCustomerId = (value: unknown): value is CustomerId => {
  return CUSTOMER_IDS.some((id) => id === value)
}

// The cookie is client controlled, so anything unknown falls back to the default
export const parseCustomerId = (value?: string): CustomerId => {
  return isCustomerId(value) ? value : DEFAULT_CUSTOMER_ID
}
