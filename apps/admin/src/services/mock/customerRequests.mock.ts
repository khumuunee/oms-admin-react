/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 * Зөвхөн `src/services/customerRequestService.ts` эндээс импортлох ёстой.
 *
 *  - `?mock=empty`      — хүсэлтийн жагсаалт хоосон
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — батлах / буцаах API алдаа буцаана
 *
 * Туршилтын код: cr-112 (9911-4820, сүүлийн хүсэлт) 482913, cr-111 (9911-4820, өмнөх) 105577, cr-108 (8805-3190) 730264
 */
import { REQUEST_TTL_HOURS } from '@oms/shared/lib/accessRequests'
import type { Customer } from '@oms/shared/types/customer'
import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import { CustomerRequestError } from '@/lib/customerRequestError'
import { customerToInput } from '@/lib/customers'
import { addMockCustomer, MOCK_CUSTOMERS } from '@/services/mock/customers.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { RequestApproval } from '@/types/customerRequest'

/** Бүртгэлтэй харилцагчийн PIN хүсэлтэд */
const from = (customerId: string): Pick<CustomerRequest, 'phone' | 'customer'> => {
  const customer = MOCK_CUSTOMERS.find((c) => c.id === customerId)
  if (!customer) throw new Error(`Харилцагч олдсонгүй: ${customerId}`)
  return { phone: customer.phone, customer }
}

/** Батлагдсан бүртгүүлэх хүсэлтэд: үүссэн харилцагчтай ижил мэдээлэл */
const registrationOf = ({ phone, market, stall, contactName }: Customer): Pick<CustomerRequest, 'phone' | 'registration'> => ({
  phone,
  registration: { market, stall, contactName },
})

const HOUR_MS = 60 * 60 * 1000
const MAX_CODE_ATTEMPTS = 5
/** BE админыг session-оос нь тогтооно. */
const ADMIN_NAME = 'Туршилтын админ'

const hoursAgo = (hours: number) => new Date(Date.now() - hours * HOUR_MS).toISOString()

/** Огноог одоогийн цагаас тооцно: тогтмол огноотой бол 48 цагийн дүрмээр бүгд дуусна. */
function seed(
  request: Omit<CustomerRequest, 'createdAt' | 'expiresAt' | 'requiresCode'>,
  createdHoursAgo: number,
): CustomerRequest {
  const isResolved = request.status !== 'new' && request.status !== 'expired'
  return {
    ...request,
    requiresCode: request.id in CODES,
    createdAt: hoursAgo(createdHoursAgo),
    expiresAt: hoursAgo(createdHoursAgo - REQUEST_TTL_HOURS),
    resolvedAt: isResolved ? hoursAgo(createdHoursAgo - 0.5) : undefined,
    resolvedBy: request.status === 'approved' || request.status === 'returned' ? ADMIN_NAME : undefined,
  }
}

/** Сервер талд л байх зөв кодууд */
const CODES: Record<string, string> = { 'cr-112': '482913', 'cr-111': '105577', 'cr-108': '730264' }
const failedAttempts = new Map<string, number>()

let requestsDb: CustomerRequest[] = hasMockFlag('empty')
  ? []
  : [
      seed({ id: 'cr-112', type: 'device', status: 'new', ...from('c-001') }, 0.5),
      seed({ id: 'cr-111', type: 'device', status: 'new', ...from('c-001') }, 1),
      seed({ id: 'cr-110', type: 'device', status: 'new', ...from('c-011') }, 2),
      seed(
        {
          id: 'cr-109',
          type: 'register',
          status: 'new',
          phone: '+976 9915-7788',
          registration: { market: 'Барс 2', stall: '45А', contactName: 'Э. Номин', extraPhone: '+976 8815-7788' },
        },
        3,
      ),
      seed({ id: 'cr-108', type: 'pin-reset', status: 'new', ...from('c-002') }, 4),
      seed({ id: 'cr-107', type: 'pin-unblock', status: 'new', ...from('c-005') }, 5),
      seed({ id: 'cr-106', type: 'register', status: 'approved', ...registrationOf(MOCK_CUSTOMERS[10]) }, 26),
      seed({ id: 'cr-105', type: 'pin-unblock', status: 'approved', ...from('c-001') }, 30),
      seed({ id: 'cr-104', type: 'pin-reset', status: 'approved', ...from('c-007') }, 50),
      seed(
        {
          id: 'cr-103',
          type: 'register',
          status: 'returned',
          phone: '+976 8890-1122',
          registration: { market: 'Хархорин', stall: '51', contactName: 'П. Дорж' },
          returnReason: 'Гэрээ хийгдээгүй байна',
        },
        55,
      ),
      seed({ id: 'cr-102', type: 'device', status: 'expired', ...from('c-004') }, 60),
      seed({ id: 'cr-101', type: 'device', status: 'cancelled', ...from('c-009') }, 72),
    ]

/** Хугацаа нь өнгөрсөн хүсэлтийг `expired` болгоно. */
function expireRequests() {
  requestsDb = requestsDb.map((r) =>
    r.status === 'new' && new Date(r.expiresAt).getTime() <= Date.now() ? { ...r, status: 'expired' } : r,
  )
}

const copy = (request: CustomerRequest): CustomerRequest => ({
  ...request,
  customer: request.customer && { ...request.customer },
  registration: request.registration && { ...request.registration },
})

export async function mockFetchCustomerRequests(): Promise<CustomerRequest[]> {
  await delay(200)
  if (hasMockFlag('load-error')) throw new Error('Mock: хүсэлт ачаалахад алдаа')
  expireRequests()
  return requestsDb.map(copy)
}

/** Зөвхөн шинэ хүсэлтийг шийдвэрлэнэ. */
async function findNewRequest(id: string): Promise<CustomerRequest> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: хүсэлт шийдвэрлэхэд алдаа')
  expireRequests()
  const request = requestsDb.find((r) => r.id === id)
  if (!request) throw new Error(`Хүсэлт олдсонгүй: ${id}`)
  if (request.status === 'expired') throw new CustomerRequestError('expired')
  if (request.status !== 'new') throw new CustomerRequestError('already-resolved')
  return request
}

function resolve(
  request: CustomerRequest,
  changes: Pick<CustomerRequest, 'status' | 'returnReason'>,
  resolvedBy?: string,
): CustomerRequest {
  const updated: CustomerRequest = { ...request, ...changes, resolvedAt: new Date().toISOString(), resolvedBy }
  requestsDb = requestsDb.map((r) => (r.id === request.id ? updated : r))
  return copy(updated)
}

function verifyCode(request: CustomerRequest, code: string | undefined) {
  if (!request.requiresCode || code === CODES[request.id]) return
  const attempts = (failedAttempts.get(request.id) ?? 0) + 1
  failedAttempts.set(request.id, attempts)
  if (attempts < MAX_CODE_ATTEMPTS) throw new CustomerRequestError('wrong-code')
  resolve(request, { status: 'cancelled' })
  throw new CustomerRequestError('too-many-attempts')
}

/** Төхөөрөмж зөвшөөрөх, PIN цуцлах, блок гаргахыг BE хийнэ; энд зөвхөн хүсэлтийн төлөв, шинэ харилцагч. */
export async function mockApproveCustomerRequest(
  id: string,
  { phoneConfirmed, code }: RequestApproval,
): Promise<CustomerRequest> {
  const request = await findNewRequest(id)
  if (request.type !== 'pin-unblock' && !phoneConfirmed) throw new Error('Mock: утсаар баталгаажуулаагүй')
  verifyCode(request, code)

  if (request.type === 'register') {
    if (!request.registration) throw new Error('Mock: бүртгүүлэх хүсэлтийн мэдээлэл дутуу')
    addMockCustomer(customerToInput({ ...request.registration, phone: request.phone }))
  }
  const approved = resolve(request, { status: 'approved' }, ADMIN_NAME)
  // Эдгээр нь ижил дугаарын бусад төхөөрөмжийн хүсэлтийг хүчингүй болгоно; `device` болгохгүй.
  if (request.type === 'register' || request.type === 'pin-reset') {
    for (const other of requestsDb.filter((r) => r.phone === request.phone && r.status === 'new')) {
      resolve(other, { status: 'cancelled' })
    }
  }
  return approved
}

export async function mockReturnCustomerRequest(id: string, reason: string): Promise<CustomerRequest> {
  const returnReason = reason.trim()
  if (!returnReason) throw new Error('Буцаах шалтгаан оруулаагүй байна')
  return resolve(await findNewRequest(id), { status: 'returned', returnReason }, ADMIN_NAME)
}
