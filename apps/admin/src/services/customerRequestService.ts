import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import {
  mockApproveCustomerRequest,
  mockFetchCustomerRequests,
  mockReturnCustomerRequest,
} from '@/services/mock/customerRequests.mock'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
// PIN цуцлах, блок гаргах үйлдлийг батлах үед сервер талд хийнэ.

export function getCustomerRequests(): Promise<CustomerRequest[]> {
  return mockFetchCustomerRequests() // → GET /customer-requests
}

/** `register` хүсэлтийн утас аль хэдийн бүртгэлтэй бол `PhoneTakenError`. */
export function approveCustomerRequest(id: string): Promise<CustomerRequest> {
  return mockApproveCustomerRequest(id) // → POST /customer-requests/:id/approve
}

export function returnCustomerRequest(id: string, reason: string): Promise<CustomerRequest> {
  return mockReturnCustomerRequest(id, reason) // → POST /customer-requests/:id/return { reason }
}
