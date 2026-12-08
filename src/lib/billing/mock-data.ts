import { Customer, Invoice } from "./types"

export const customers: Customer[] = [
  {
    id: "c1",
    phone: "+306900000001",
    name: "Maria Papadopoulou",
    plan: "Unlimited 25",
  },
  {
    id: "c2",
    phone: "+306900000002",
    name: "Nikos Georgiou",
    plan: "Basic 15",
  },
]

// Kept out of order on purpose, the service sorts by month
export const invoicesByCustomer: Record<string, Invoice[]> = {
  c1: [
    {
      month: "2026-11",
      amount: 37,
      status: "due",
      items: [
        { label: "Unlimited 25", amount: 25 },
        { label: "Roaming (Italy)", amount: 12 },
      ],
    },
    {
      month: "2026-10",
      amount: 25,
      status: "paid",
      items: [{ label: "Unlimited 25", amount: 25 }],
    },
  ],
  c2: [
    {
      month: "2026-10",
      amount: 15,
      status: "paid",
      items: [{ label: "Basic 15", amount: 15 }],
    },
    {
      month: "2026-11",
      amount: 15,
      status: "due",
      items: [{ label: "Basic 15", amount: 15 }],
    },
  ],
}
