import { getCurrentCustomerId } from "@/lib/auth/current-customer"
import { Chat } from "@/components/chat/chat"

export default async function Page() {
  const customerId = await getCurrentCustomerId()

  return <Chat initialCustomerId={customerId} />
}
