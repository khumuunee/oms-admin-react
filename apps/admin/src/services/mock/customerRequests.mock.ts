/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 * Зөвхөн `src/services/customerRequestService.ts` эндээс импортлох ёстой.
 *
 *  - `?mock=empty`      — хүсэлтийн жагсаалт хоосон
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — батлах / буцаах API алдаа буцаана
 */
import { toLocalPhone } from '@oms/shared/lib/phone'
import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import { EMPTY_CUSTOMER_INPUT } from '@/lib/customers'
import { addMockCustomer, MOCK_CUSTOMERS } from '@/services/mock/customers.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'

/** Бүртгэлтэй харилцагчийн PIN хүсэлтэд */
const from = (customerId: string): Pick<CustomerRequest, 'phone' | 'customer'> => {
  const customer = MOCK_CUSTOMERS.find((c) => c.id === customerId)
  if (!customer) throw new Error(`Харилцагч олдсонгүй: ${customerId}`)
  return { phone: customer.phone, customer }
}

let requestsDb: CustomerRequest[] = hasMockFlag('empty')
  ? []
  : [
      { id: 'cr-109', type: 'register', status: 'new', phone: '+976 9915-7788', createdAt: '2026-12-22T11:20:00+08:00' },
      { id: 'cr-108', type: 'pin-reset', status: 'new', ...from('c-002'), createdAt: '2026-12-22T10:05:00+08:00' },
      { id: 'cr-107', type: 'pin-unblock', status: 'new', ...from('c-005'), createdAt: '2026-12-22T09:40:00+08:00' },
      {
        id: 'cr-106',
        type: 'register',
        status: 'approved',
        phone: MOCK_CUSTOMERS[10].phone,
        createdAt: '2026-12-21T16:30:00+08:00',
        resolvedAt: '2026-12-21T16:52:00+08:00',
      },
      {
        id: 'cr-105',
        type: 'pin-unblock',
        status: 'approved',
        ...from('c-001'),
        createdAt: '2026-12-21T13:12:00+08:00',
        resolvedAt: '2026-12-21T13:20:00+08:00',
      },
      {
        id: 'cr-104',
        type: 'pin-reset',
        status: 'approved',
        ...from('c-007'),
        createdAt: '2026-12-20T18:02:00+08:00',
        resolvedAt: '2026-12-20T18:30:00+08:00',
      },
      {
        id: 'cr-103',
        type: 'register',
        status: 'returned',
        phone: '+976 8890-1122',
        createdAt: '2026-12-20T12:45:00+08:00',
        resolvedAt: '2026-12-20T14:00:00+08:00',
        returnReason: 'Гэрээ хийгдээгүй байна',
      },
      {
        id: 'cr-102',
        type: 'pin-reset',
        status: 'returned',
        ...from('c-004'),
        createdAt: '2026-12-19T10:15:00+08:00',
        resolvedAt: '2026-12-19T10:40:00+08:00',
        returnReason: 'Утсаар холбогдож баталгаажуулж чадсангүй',
      },
      {
        id: 'cr-101',
        type: 'pin-unblock',
        status: 'returned',
        ...from('c-009'),
        createdAt: '2026-12-18T09:30:00+08:00',
        resolvedAt: '2026-12-18T09:55:00+08:00',
        returnReason: 'PIN код блоклогдоогүй байна',
      },
    ]

const copy = (request: CustomerRequest): CustomerRequest => ({
  ...request,
  customer: request.customer && { ...request.customer },
})

export async function mockFetchCustomerRequests(): Promise<CustomerRequest[]> {
  await delay(200)
  if (hasMockFlag('load-error')) throw new Error('Mock: хүсэлт ачаалахад алдаа')
  return requestsDb.map(copy)
}

/** Зөвхөн шинэ хүсэлтийг шийдвэрлэнэ. */
async function findNewRequest(id: string): Promise<CustomerRequest> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: хүсэлт шийдвэрлэхэд алдаа')
  const request = requestsDb.find((r) => r.id === id)
  if (!request) throw new Error(`Хүсэлт олдсонгүй: ${id}`)
  if (request.status !== 'new') throw new Error('Хүсэлт аль хэдийн шийдвэрлэгдсэн')
  return request
}

function resolve(
  request: CustomerRequest,
  changes: Pick<CustomerRequest, 'status' | 'returnReason'>,
): CustomerRequest {
  const updated: CustomerRequest = { ...request, ...changes, resolvedAt: new Date().toISOString() }
  requestsDb = requestsDb.map((r) => (r.id === request.id ? updated : r))
  return copy(updated)
}

/** PIN хүсэлтийн хувьд зөвхөн төлөв солино; PIN цуцлах, блок гаргахыг BE хийнэ. */
export async function mockApproveCustomerRequest(id: string): Promise<CustomerRequest> {
  const request = await findNewRequest(id)
  if (request.type === 'register') addMockCustomer({ ...EMPTY_CUSTOMER_INPUT, phone: toLocalPhone(request.phone) })
  return resolve(request, { status: 'approved' })
}

export async function mockReturnCustomerRequest(id: string, reason: string): Promise<CustomerRequest> {
  const returnReason = reason.trim()
  if (!returnReason) throw new Error('Буцаах шалтгаан оруулаагүй байна')
  return resolve(await findNewRequest(id), { status: 'returned', returnReason })
}
