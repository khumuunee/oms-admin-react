import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import type { RequestApproval } from '@/types/customerRequest'
import {
  mockApproveCustomerRequest,
  mockFetchCustomerRequests,
  mockReturnCustomerRequest,
} from '@/services/mock/customerRequests.mock'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
// Зөв кодыг API хэзээ ч буцаахгүй. Код шалгах, төхөөрөмж зөвшөөрөх, PIN цуцлах, блок гаргахыг сервер нэг transaction-аар хийж,
// audit log-д бичнэ. Шаардлага: apps/buyer/CLAUDE.md → "Backend requirements".

export function getCustomerRequests(): Promise<CustomerRequest[]> {
  return mockFetchCustomerRequests() // → GET /customer-requests
}

/**
 * Код буруу, хүсэлт шийдвэрлэгдсэн / дууссан бол `CustomerRequestError`,
 * `register` хүсэлтийн утас аль хэдийн бүртгэлтэй бол `PhoneTakenError`.
 */
export function approveCustomerRequest(id: string, approval: RequestApproval): Promise<CustomerRequest> {
  return mockApproveCustomerRequest(id, approval) // → POST /customer-requests/:id/approve { phoneConfirmed, code? }
}

export function returnCustomerRequest(id: string, reason: string): Promise<CustomerRequest> {
  return mockReturnCustomerRequest(id, reason) // → POST /customer-requests/:id/return { reason }
}
