import type { ChangePinInput } from '@oms/shared/types/pin'
import type { LoginInput, Session } from '@/types/auth'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
// PIN шалгалт, оролдлогын хязгаар, token шалгалтыг заавал сервер талд хийнэ.
import { mockChangePin, mockCheckPhone, mockLogin } from '@/services/mock/auth.mock'

/** Бүртгэлгүй бол `AuthError('phone-not-found')`. */
export function checkPhone(phone: string): Promise<void> {
  return mockCheckPhone(phone) // → POST /auth/check-phone
}

export function login(input: LoginInput): Promise<Session> {
  return mockLogin(input) // → POST /auth/login
}

export function changePin(token: string, input: ChangePinInput): Promise<void> {
  return mockChangePin(token, input) // → PUT /auth/pin (Authorization: Bearer <token>)
}
