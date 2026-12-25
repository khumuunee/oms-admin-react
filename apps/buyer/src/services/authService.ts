import type { ChangePinInput } from '@oms/shared/types/pin'
import type { LoginInput, PhoneStatus, Session } from '@/types/auth'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино (`credentials: 'include'`).
// Session, төхөөрөмж хоёр тусдаа HttpOnly cookie-д байна: frontend уншихгүй, дамжуулахгүй.
// `csrfToken`-ыг `X-CSRF-Token` header-ээр илгээнэ. Шаардлага: apps/buyer/CLAUDE.md → "Backend requirements".
import {
  mockChangePin,
  mockCheckPhone,
  mockCreatePin,
  mockGetSession,
  mockLogin,
  mockLogout,
} from '@/services/mock/auth.mock'

/** Нэвтрээгүй бол `null`. */
export function getSession(): Promise<Session | null> {
  return mockGetSession() // → GET /auth/session
}

export function checkPhone(phone: string): Promise<PhoneStatus> {
  return mockCheckPhone(phone) // → POST /auth/check-phone
}

/** Төхөөрөмж зөвшөөрөгдөөгүй бол PIN-ийг шалгахгүйгээр `AuthError('device-not-approved')`. */
export function login(input: LoginInput): Promise<Session> {
  return mockLogin(input) // → POST /auth/login
}

/** PIN үүсгээд шууд нэвтрүүлнэ. Нэг удаагийн эрх нь харилцагч + төхөөрөмжид холбоотой. */
export function createPin(input: LoginInput): Promise<Session> {
  return mockCreatePin(input) // → POST /auth/pin
}

export function changePin(csrfToken: string, input: ChangePinInput): Promise<void> {
  return mockChangePin(csrfToken, input) // → PUT /auth/pin
}

export function logout(csrfToken: string): Promise<void> {
  return mockLogout(csrfToken) // → POST /auth/logout
}
