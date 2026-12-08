import { cookies } from "next/headers"
import { CUSTOMER_COOKIE, DEFAULT_CUSTOMER_ID } from "@/lib/auth/customer"

export const getCurrentCustomerId = async () => {
  const cookieStore = await cookies()

  return cookieStore.get(CUSTOMER_COOKIE)?.value ?? DEFAULT_CUSTOMER_ID
}
