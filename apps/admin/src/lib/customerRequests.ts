import type { Option } from '@oms/shared/types/common'
import type { CustomerRequest, CustomerRequestStatus, CustomerRequestType } from '@oms/shared/types/customerRequest'
import { matchesCustomer, matchesPhone } from '@/lib/customers'
import type {
  CustomerRequestFilterState,
  CustomerRequestStatusFilter,
  CustomerRequestTypeFilter,
} from '@/types/customerRequest'

export const REQUEST_TYPE_LABELS: Record<CustomerRequestType, string> = {
  register: 'Бүртгүүлэх',
  device: 'Шинэ төхөөрөмж',
  'pin-reset': 'PIN код сэргээх',
  'pin-unblock': 'PIN код блок гаргах',
}

export const REQUEST_STATUS_LABELS: Record<CustomerRequestStatus, string> = {
  new: 'Шинэ',
  approved: 'Баталсан',
  returned: 'Буцаасан',
  expired: 'Хугацаа дууссан',
  cancelled: 'Цуцлагдсан',
}

export const REQUEST_TYPE_OPTIONS: Option<CustomerRequestTypeFilter>[] = [
  { value: 'all', label: 'Бүх төрөл' },
  { value: 'register', label: REQUEST_TYPE_LABELS.register },
  { value: 'device', label: REQUEST_TYPE_LABELS.device },
  { value: 'pin-reset', label: REQUEST_TYPE_LABELS['pin-reset'] },
  { value: 'pin-unblock', label: REQUEST_TYPE_LABELS['pin-unblock'] },
]

export const REQUEST_STATUS_OPTIONS: Option<CustomerRequestStatusFilter>[] = [
  { value: 'all', label: 'Бүгд' },
  { value: 'new', label: REQUEST_STATUS_LABELS.new },
  { value: 'approved', label: REQUEST_STATUS_LABELS.approved },
  { value: 'returned', label: REQUEST_STATUS_LABELS.returned },
  { value: 'expired', label: REQUEST_STATUS_LABELS.expired },
  { value: 'cancelled', label: REQUEST_STATUS_LABELS.cancelled },
]

export const INITIAL_REQUEST_FILTERS: CustomerRequestFilterState = { search: '', type: 'all', status: 'all' }

/** Илгээсэн утас, эсвэл харилцагчийн (бүртгэлтэй, эсвэл бүртгүүлэх формд бичсэн) лангуу, нэрээр хайна. */
function matchesSearch({ phone, customer, registration }: CustomerRequest, query: string): boolean {
  if (!query || phone.includes(query) || matchesPhone(phone, query)) return true
  const details = customer ?? (registration && { ...registration, phone })
  return details !== undefined && matchesCustomer(details, query)
}

/** Дугаар бүрийн шийдвэрлээгүй хүсэлтийн тоо: өөр өөр төхөөрөмжөөс зэрэг ирсэн байж болно. */
export function countPendingByPhone(requests: CustomerRequest[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const { phone, status } of requests) {
    if (status === 'new') counts.set(phone, (counts.get(phone) ?? 0) + 1)
  }
  return counts
}

export function filterCustomerRequests(
  requests: CustomerRequest[],
  { search, type, status }: CustomerRequestFilterState,
): CustomerRequest[] {
  const query = search.trim().toLowerCase()
  return requests.filter(
    (r) => (type === 'all' || r.type === type) && (status === 'all' || r.status === status) && matchesSearch(r, query),
  )
}
