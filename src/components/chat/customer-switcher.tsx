import { Button } from "@/components/ui/button"
import { CUSTOMER_IDS } from "@/lib/auth/customer"

export interface ICustomerSwitcherProps {
  value: string
  onChange: (id: string) => void
  disabled?: boolean
}

export function CustomerSwitcher({
  value,
  onChange,
  disabled = false,
}: ICustomerSwitcherProps) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Customer">
      {CUSTOMER_IDS.map((id) => (
        <Button
          key={id}
          size="sm"
          variant={id === value ? "default" : "outline"}
          aria-pressed={id === value}
          onClick={() => onChange(id)}
          disabled={disabled}
        >
          {id}
        </Button>
      ))}
    </div>
  )
}
