export interface Customer {
  id: string
  phone: string
  name: string
  plan: string
}

export interface InvoiceItem {
  label: string
  amount: number
}

export interface Invoice {
  month: string
  amount: number
  status: "paid" | "due"
  items: InvoiceItem[]
}
