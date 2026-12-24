import type { CustomerRequestStatus, CustomerRequestType } from '@oms/shared/types/customerRequest'

export interface AuthUser {
  id: string
  name: string
  /** Улсын кодгүй 8 орон, ж: "99112233" */
  phone: string
  /** Захын нэр, ж: "Нарантуул 1" */
  market: string
  /** Лангууны дугаар, ж: "320А" */
  stall: string
}

/** Session өөрөө HttpOnly cookie-д байна; frontend зөвхөн үүнийг мэднэ. */
export interface Session {
  /** Энэ session-д холбогдсон: CSRF-ээс гадна өөр tab-д хэрэглэгч солигдсоныг сервер үүгээр илрүүлнэ. */
  csrfToken: string
  user: AuthUser
}

/** Session дуусгавар болсон шалтгаан; нэвтрэх хуудсанд харуулна. */
export type SessionEndReason = 'session-expired' | 'device-revoked'

export interface LoginInput {
  phone: string
  pin: string
}

export interface ChangePinInput {
  currentPin: string
  newPin: string
}

/** Энэ төхөөрөмжөөс илгээсэн хүсэлт */
export interface AccessRequest {
  type: CustomerRequestType
  status: CustomerRequestStatus
  /** ISO 8601 */
  createdAt: string
  /** ISO 8601 */
  expiresAt: string
  /** Админд утсаар хэлэх 6 оронтой код; шаардлагагүй бол байхгүй */
  code?: string
  /** Зөвхөн `returned` үед */
  returnReason?: string
}

export interface AccessRequestInput {
  phone: string
  type: Exclude<CustomerRequestType, 'register'>
  /** Идэвхтэй хүсэлтийг цуцалж, шинэ код авна. */
  renew?: boolean
}

/**
 * Дугаар + энэ төхөөрөмжийн төлөв:
 * - `active`         — зөвшөөрөгдсөн, PIN-ээр нэвтэрнэ (`request`: хянагдаж буй / буцаагдсан PIN хүсэлт)
 * - `pin-required`   — зөвшөөрөгдсөн, PIN-ээ үүсгэнэ
 * - `device-unknown` — бүртгэлтэй дугаар, танихгүй төхөөрөмж
 * - `request`        — энэ төхөөрөмж хүсэлт илгээсэн, батлагдаагүй
 * - `not-found`      — бүртгэлгүй
 */
export type PhoneStatus =
  | { status: 'active'; request?: AccessRequest }
  | { status: 'device-unknown'; canResetPin: boolean }
  | { status: 'pin-required' }
  | { status: 'request' }
  | { status: 'not-found' }

/** Нэвтрэх боломжтой төлөвүүд */
export type VerifiedPhone = Extract<PhoneStatus, { status: 'active' | 'pin-required' }>

export type AuthErrorCode =
  | SessionEndReason
  | 'session-changed'
  | 'phone-not-found'
  | 'wrong-pin'
  | 'locked'
  | 'device-not-approved'
  | 'pin-setup-invalid'
  | 'phone-taken'
  | 'request-invalid'
  | 'rate-limited'

/** Нэвтрэлтийн хуудсууд хооронд дамжуулах дугаар (8 орон) */
export interface PhoneLocationState {
  phone: string
}

/** Цэсний дэд хуудас руу дамжуулах буцах хаяг */
export interface FromLocationState {
  from?: string
}
