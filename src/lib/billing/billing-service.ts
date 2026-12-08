import { customers, invoicesByCustomer } from "./mock-data"
import { Customer, Invoice } from "./types"

export function getCustomer(id: string): Customer | null {
  return customers.find((c) => c.id === id) ?? null
}

export function getInvoices(customerId: string, lastN = 3): Invoice[] {
  // hasOwn so ids like "constructor" don't resolve to Object.prototype
  if (!Object.hasOwn(invoicesByCustomer, customerId) || lastN <= 0) return []

  const sorted = [...invoicesByCustomer[customerId]].sort((a, b) =>
    a.month.localeCompare(b.month)
  )

  return sorted.slice(-lastN)
}
