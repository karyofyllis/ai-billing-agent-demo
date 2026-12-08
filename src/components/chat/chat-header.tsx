import {
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CustomerSwitcher } from "@/components/chat/customer-switcher"

export interface IChatHeaderProps {
  customerId: string
  onCustomerChange: (id: string) => void
  disabled?: boolean
}

export function ChatHeader({
  customerId,
  onCustomerChange,
  disabled = false,
}: IChatHeaderProps) {
  return (
    <CardHeader>
      <CardTitle>Billing assistant</CardTitle>
      <CardDescription>Ask about your plan and invoices.</CardDescription>
      <CardAction>
        <CustomerSwitcher
          value={customerId}
          onChange={onCustomerChange}
          disabled={disabled}
        />
      </CardAction>
    </CardHeader>
  )
}
