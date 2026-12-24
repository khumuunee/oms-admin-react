/**
 * ТҮР MOCK ХҮСЭЛТ — BE (Hono API) холбогдох үед устгана. Админы баталгааг `db.mock.ts`-ийн `?mock=approve`-оор дуурайна.
 *  - `?mock=load-error` — захын жагсаалт, хүсэлтийн төлөв ачаалах API алдаа буцаана
 *  - `?mock=save-error` — хүсэлт илгээх API алдаа буцаана
 */
import type { CustomerInput } from '@oms/shared/types/customer'
import { AuthError } from '@/lib/authError'
import {
  addRequest,
  ensureDeviceId,
  findAccount,
  findApproval,
  findLatestRequest,
  getDeviceId,
  withDb,
  type MockDb,
  type MockRequest,
} from '@/services/mock/db.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { AccessRequest, AccessRequestInput } from '@/types/auth'

const MARKETS = ['Нарантуул 1', 'Sunday plaza 1', 'Дүнжингарав', 'Хархорин', 'Бөмбөгөр шинэ']
const MAX_REQUESTS_PER_HOUR = 10

export const toAccessRequest = ({ type, status, createdAt, expiresAt, code, returnReason }: MockRequest): AccessRequest => ({
  type,
  status,
  createdAt: new Date(createdAt).toISOString(),
  expiresAt: new Date(expiresAt).toISOString(),
  code: status === 'new' ? code : undefined,
  returnReason,
})

function failIfRateLimited(db: MockDb, deviceId: string) {
  const recent = db.requests.filter((r) => r.deviceId === deviceId && r.createdAt > Date.now() - 60 * 60 * 1000)
  if (recent.length >= MAX_REQUESTS_PER_HOUR) throw new AuthError('rate-limited')
}

async function save() {
  await delay(300)
  if (hasMockFlag('save-error')) throw new Error('Mock: хүсэлт илгээхэд алдаа')
}

export async function mockFetchMarkets(): Promise<string[]> {
  await delay(150)
  if (hasMockFlag('load-error')) throw new Error('Mock: зах ачаалахад алдаа')
  return [...MARKETS]
}

export async function mockFetchAccessRequest(phone: string): Promise<AccessRequest | null> {
  await delay(200)
  if (hasMockFlag('load-error')) throw new Error('Mock: хүсэлт ачаалахад алдаа')
  return withDb((db) => {
    const request = findLatestRequest(db, phone, getDeviceId())
    return request ? toAccessRequest(request) : null
  })
}

export async function mockSubmitRegistration(input: CustomerInput): Promise<AccessRequest> {
  await save()
  return withDb((db) => {
    if (findAccount(db, input.phone)) throw new AuthError('phone-taken')
    const deviceId = ensureDeviceId()
    const latest = findLatestRequest(db, input.phone, deviceId)
    // Давхар илгээсэн бол байгааг нь буцаана; мэдээллээ зассан бол шинэ хүсэлтээр солино.
    if (latest?.status === 'new' && JSON.stringify(latest.registration) === JSON.stringify(input)) {
      return toAccessRequest(latest)
    }
    failIfRateLimited(db, deviceId)
    return toAccessRequest(addRequest(db, { phone: input.phone, deviceId, type: 'register', registration: input }, false))
  })
}

export async function mockSubmitAccessRequest({ phone, type, renew = false }: AccessRequestInput): Promise<AccessRequest> {
  await save()
  return withDb((db) => {
    const account = findAccount(db, phone)
    if (!account) throw new AuthError('phone-not-found')
    const deviceId = ensureDeviceId()
    const isApproved = findApproval(db, account.user.id, deviceId) !== undefined
    const isAllowed = {
      device: !isApproved,
      'pin-reset': account.pin !== null,
      'pin-unblock': isApproved && account.lockedUntil > Date.now(),
    }[type]
    if (!isAllowed) throw new AuthError('request-invalid')

    const latest = findLatestRequest(db, phone, deviceId)
    if (!renew && latest?.status === 'new' && latest.type === type) return toAccessRequest(latest)
    failIfRateLimited(db, deviceId)
    return toAccessRequest(addRequest(db, { phone, deviceId, type }, account.hadDevice && !isApproved))
  })
}
