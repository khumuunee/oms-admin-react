import type { CustomerInput } from '@oms/shared/types/customer'
import {
  mockFetchAccessRequest,
  mockFetchMarkets,
  mockSubmitAccessRequest,
  mockSubmitRegistration,
} from '@/services/mock/accessRequests.mock'
import type { AccessRequest, AccessRequestInput } from '@/types/auth'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино (`credentials: 'include'`, JSON body).
// Нэвтрээгүй үед дуудагдана. Сервер төхөөрөмжийг HttpOnly device cookie-гоор таньж, байхгүй бол энд олгоно.
// Дэлгэрэнгүй шаардлага: apps/buyer/CLAUDE.md → "Backend requirements".

export function getMarkets(): Promise<string[]> {
  return mockFetchMarkets() // → GET /markets
}

/** Энэ төхөөрөмжийн сүүлийн хүсэлт. Өөр төхөөрөмжийн хүсэлтийг сервер буцаахгүй. */
export function getAccessRequest(phone: string): Promise<AccessRequest | null> {
  return mockFetchAccessRequest(phone) // → GET /customer-requests/current?phone=
}

/** Дугаар бүртгэлтэй бол `AuthError('phone-taken')`. Ижил хүсэлтийг давтвал байгааг нь буцаана. */
export function submitRegistration(input: CustomerInput): Promise<AccessRequest> {
  return mockSubmitRegistration(input) // → POST /customer-requests/register
}

/**
 * Код шаардах эсэхийг сервер төхөөрөмжийн түүхээр шийднэ.
 * Идэвхтэй ижил хүсэлтийг буцаана; `renew` эсвэл өөр төрөл бол хуучныг цуцалж шинийг үүсгэнэ.
 */
export function submitAccessRequest(input: AccessRequestInput): Promise<AccessRequest> {
  return mockSubmitAccessRequest(input) // → POST /customer-requests
}
