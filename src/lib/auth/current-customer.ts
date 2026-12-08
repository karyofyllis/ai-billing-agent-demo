import { cookies } from "next/headers"
import { CUSTOMER_COOKIE, parseCustomerId } from "@/lib/auth/customer"

export const getCurrentCustomerId = async () => {
  const cookieStore = await cookies()

  return parseCustomerId(cookieStore.get(CUSTOMER_COOKIE)?.value)
}
