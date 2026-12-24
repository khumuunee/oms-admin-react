/**
 * ТҮР MOCK "СЕРВЕР"-ИЙН ӨГӨГДӨЛ — BE (Hono API) холбогдох үед `services/mock/`-тэй хамт устгана. Жинхэнэ хамгаалалт БИШ.
 * Reload хийхэд хүсэлт, код, зөвшөөрөл хэвээр үлдэхийн тулд `localStorage`-д хадгална.
 * HttpOnly cookie-г мөн энд дуурайна: энэ хавтаснаас гадуурх код түүнийг мэдэхгүй.
 *
 * Туршилтын дугаар (анхны browser-т):
 *  - 9911-4820 / PIN 1234, 9908-1564 / PIN 4321 — төхөөрөмж зөвшөөрөгдсөн
 *  - 9925-1109 — админ бүртгэсэн, төхөөрөмжгүй, PIN-гүй
 *  - 9915-7788 — бүртгүүлэх хүсэлт хянагдаж буй, 8890-1122 — буцаагдсан
 *
 * Нэг удаагийн үйлдэл: `?mock=<flag>`-тай нээхэд биелээд, хаягнаас арилна.
 *  - `reset`          — бүх өгөгдлийг анхны төлөвт оруулна
 *  - `approve`        — энэ browser-ийн хүлээгдэж буй хүсэлтүүдийг админ баталсан мэт
 *  - `return`         — мөн адил, буцаасан мэт
 *  - `expire-request` — хүлээгдэж буй хүсэлтүүдийн хугацааг дуусгана
 *  - `expire-session` — session-ий хугацааг дуусгана
 *  - `revoke-device`  — нэвтэрсэн харилцагчийн энэ төхөөрөмжийн зөвшөөрлийг цуцална
 *  - `new-device`     — cookie-г устгана (өөр утас / browser мэт)
 */
import { ACCESS_CODE_LENGTH, REQUEST_TTL_MS } from '@oms/shared/lib/accessRequests'
import type { CustomerInput } from '@oms/shared/types/customer'
import type { CustomerRequestStatus, CustomerRequestType } from '@oms/shared/types/customerRequest'
import { hasMockFlag } from '@/services/mock/mockUtils'
import type { AuthUser } from '@/types/auth'

const HOUR_MS = 60 * 60 * 1000
const SESSION_TTL_MS = 12 * HOUR_MS
const DEVICE_TTL_MS = 365 * 24 * HOUR_MS
const DB_KEY = 'oms-buyer.mock-db'
const COOKIE_KEY = 'oms-buyer.mock-cookies'

export interface MockAccount {
  user: AuthUser
  /** `null` — үүсгээгүй, эсвэл сэргээх хүсэлтээр цуцлагдсан */
  pin: string | null
  failedAttempts: number
  lockedUntil: number
  /** Өмнө нь төхөөрөмж нь зөвшөөрөгдөж байсан эсэх (цуцлагдсан ч хэвээр): код шаардах эсэхийг шийднэ. */
  hadDevice: boolean
}

/** Харилцагч + төхөөрөмж хослолын зөвшөөрөл */
interface MockApproval {
  customerId: string
  deviceId: string
  /** PIN үүсгэх нэг удаагийн эрх */
  canCreatePin: boolean
}

export interface MockRequest {
  id: string
  phone: string
  deviceId: string
  type: CustomerRequestType
  status: CustomerRequestStatus
  createdAt: number
  expiresAt: number
  code?: string
  returnReason?: string
  registration?: CustomerInput
}

interface MockSession {
  id: string
  csrfToken: string
  customerId: string
  deviceId: string
  expiresAt: number
}

export interface MockDb {
  accounts: MockAccount[]
  approvals: MockApproval[]
  requests: MockRequest[]
  sessions: MockSession[]
}

interface MockCookie {
  value: string
  expiresAt: number
}

type CookieName = 'device' | 'session'
type MockCookies = Partial<Record<CookieName, MockCookie>>

function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null
  } catch {
    return null
  }
}

const write = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value))

export const randomToken = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('')

function randomCode(): string {
  const [value] = crypto.getRandomValues(new Uint32Array(1))
  return String(value % 10 ** ACCESS_CODE_LENGTH).padStart(ACCESS_CODE_LENGTH, '0')
}

// --- Cookie ---

function getCookie(name: CookieName): string | undefined {
  const cookie = read<MockCookies>(COOKIE_KEY)?.[name]
  return cookie && cookie.expiresAt > Date.now() ? cookie.value : undefined
}

function setCookie(name: CookieName, value: string, ttl: number) {
  write(COOKIE_KEY, { ...read<MockCookies>(COOKIE_KEY), [name]: { value, expiresAt: Date.now() + ttl } })
}

export function clearSessionCookie() {
  write(COOKIE_KEY, { ...read<MockCookies>(COOKIE_KEY), session: undefined })
}

export const getDeviceId = () => getCookie('device')
export const getSessionId = () => getCookie('session')

/** Танихгүй browser-т шинэ device cookie олгоно. */
export function ensureDeviceId(): string {
  const deviceId = getDeviceId() ?? randomToken()
  setCookie('device', deviceId, DEVICE_TTL_MS)
  return deviceId
}

// --- DB ---

function seed(): MockDb {
  const deviceId = ensureDeviceId()
  clearSessionCookie()
  const account = (user: AuthUser, pin: string | null): MockAccount => ({
    user,
    pin,
    failedAttempts: 0,
    lockedUntil: 0,
    hadDevice: pin !== null,
  })
  const registration = (phone: string, contactName: string): MockRequest => ({
    id: randomToken(),
    phone,
    deviceId,
    type: 'register',
    status: 'new',
    createdAt: Date.now() - HOUR_MS,
    expiresAt: Date.now() - HOUR_MS + REQUEST_TTL_MS,
    registration: { phone, extraPhone: '', market: 'Хархорин', stall: '51', contactName },
  })
  // Admin-ы mock харилцагч, хүсэлттэй ижил хүмүүс.
  return {
    accounts: [
      account({ id: 'c-001', name: 'Б. Батболд', phone: '99114820', market: 'Нарантуул 1', stall: '320А' }, '1234'),
      account({ id: 'c-004', name: 'О. Мөнхцэцэг', phone: '99081564', market: 'Хархорин', stall: '86А' }, '4321'),
      account({ id: 'c-011', name: 'Д. Төмөрбаатар', phone: '99251109', market: 'Бөмбөгөр шинэ', stall: '2Б 114' }, null),
    ],
    approvals: ['c-001', 'c-004'].map((customerId) => ({ customerId, deviceId, canCreatePin: false })),
    requests: [
      registration('99157788', 'Э. Номин'),
      { ...registration('88901122', 'П. Дорж'), status: 'returned', returnReason: 'Гэрээ хийгдээгүй байна' },
    ],
    sessions: [],
  }
}

/** Уншиж, өөрчилж, хадгална. Синхрон тул нэг transaction мэт; алдаа шидсэн ч (ж: буруу PIN-ий тоолуур) хадгална. */
export function withDb<T>(run: (db: MockDb) => T): T {
  const db = read<MockDb>(DB_KEY) ?? seed()
  for (const request of db.requests) {
    if (request.status === 'new' && request.expiresAt <= Date.now()) request.status = 'expired'
  }
  try {
    return run(db)
  } finally {
    write(DB_KEY, db)
  }
}

export const findAccount = (db: MockDb, phone: string) => db.accounts.find((a) => a.user.phone === phone)

export const findApproval = (db: MockDb, customerId: string, deviceId: string | undefined) =>
  db.approvals.find((a) => a.customerId === customerId && a.deviceId === deviceId)

/** Энэ төхөөрөмжийн хамгийн сүүлийн хүсэлт. Өөр төхөөрөмжийн хүсэлтийг хэзээ ч буцаахгүй. */
export const findLatestRequest = (db: MockDb, phone: string, deviceId: string | undefined) =>
  db.requests.findLast((r) => r.phone === phone && r.deviceId === deviceId)

/** Нэг дугаар + төхөөрөмжид нэг идэвхтэй хүсэлт: өмнөх нь цуцлагдана. */
export function addRequest(
  db: MockDb,
  input: Pick<MockRequest, 'phone' | 'deviceId' | 'type' | 'registration'>,
  requiresCode: boolean,
): MockRequest {
  cancelRequests(db, (r) => r.phone === input.phone && r.deviceId === input.deviceId)
  const now = Date.now()
  const request: MockRequest = {
    ...input,
    id: randomToken(),
    status: 'new',
    createdAt: now,
    expiresAt: now + REQUEST_TTL_MS,
    code: requiresCode ? randomCode() : undefined,
  }
  db.requests.push(request)
  return request
}

function cancelRequests(db: MockDb, matches: (request: MockRequest) => boolean) {
  for (const request of db.requests) {
    if (request.status === 'new' && matches(request)) request.status = 'cancelled'
  }
}

/** Browser-т нэг session: өмнөхийг нь устгана. Device cookie-ийн хугацааг сунгана. */
export function startSession(db: MockDb, customerId: string): MockSession {
  const previousId = getSessionId()
  const session: MockSession = {
    id: randomToken(),
    csrfToken: randomToken(),
    customerId,
    deviceId: ensureDeviceId(),
    expiresAt: Date.now() + SESSION_TTL_MS,
  }
  db.sessions = [...db.sessions.filter((s) => s.id !== previousId), session]
  setCookie('session', session.id, SESSION_TTL_MS)
  return session
}

// --- Админы үйлдлийг дуурайх ---

function approveRequest(db: MockDb, request: MockRequest) {
  const { phone, deviceId, type, registration } = request
  request.status = 'approved'

  if (type === 'register' && registration) {
    const { contactName, market, stall } = registration
    db.accounts.push({
      user: { id: `c-${randomToken().slice(0, 6)}`, name: contactName, phone, market, stall },
      pin: null,
      failedAttempts: 0,
      lockedUntil: 0,
      hadDevice: false,
    })
    cancelRequests(db, (r) => r.phone === phone)
  }

  const account = findAccount(db, phone)
  if (!account) return
  const customerId = account.user.id

  if (type === 'pin-unblock') {
    account.failedAttempts = 0
    account.lockedUntil = 0
    return
  }
  if (type === 'pin-reset') {
    account.pin = null
    account.failedAttempts = 0
    account.lockedUntil = 0
    db.sessions = db.sessions.filter((s) => s.customerId !== customerId)
    db.approvals = db.approvals.filter((a) => a.customerId !== customerId)
    cancelRequests(db, (r) => r.phone === phone)
  }
  account.hadDevice = true
  db.approvals = [
    ...db.approvals.filter((a) => a.customerId !== customerId || a.deviceId !== deviceId),
    { customerId, deviceId, canCreatePin: account.pin === null },
  ]
}

const pendingHere = (db: MockDb) => db.requests.filter((r) => r.status === 'new' && r.deviceId === getDeviceId())

const ONE_SHOT_ACTIONS: Record<string, () => void> = {
  reset: () => {
    localStorage.removeItem(DB_KEY)
    localStorage.removeItem(COOKIE_KEY)
  },
  approve: () => withDb((db) => pendingHere(db).forEach((r) => approveRequest(db, r))),
  return: () =>
    withDb((db) =>
      pendingHere(db).forEach((r) => {
        r.status = 'returned'
        r.returnReason = 'Утсаар холбогдож баталгаажуулж чадсангүй'
      }),
    ),
  'expire-request': () => withDb((db) => pendingHere(db).forEach((r) => (r.status = 'expired'))),
  'expire-session': () =>
    withDb((db) => {
      for (const session of db.sessions) if (session.id === getSessionId()) session.expiresAt = 0
    }),
  'revoke-device': () =>
    withDb((db) => {
      const session = db.sessions.find((s) => s.id === getSessionId())
      db.approvals = db.approvals.filter(
        (a) => a.customerId !== session?.customerId || a.deviceId !== session.deviceId,
      )
    }),
  // Эхлээд DB-г үүсгэнэ: эс тэгвээс анхны өгөгдөл шинэ cookie-г зөвшөөрөгдсөн гэж үзнэ.
  'new-device': () => {
    withDb(() => undefined)
    localStorage.removeItem(COOKIE_KEY)
  },
}

/** Router үүсэхээс өмнө (модуль ачаалахад) ажиллаж, reload-д давтагдахгүйн тулд flag-ийг хаягнаас авна. */
function runOneShotActions() {
  const flags = Object.keys(ONE_SHOT_ACTIONS).filter(hasMockFlag)
  if (flags.length === 0) return
  for (const flag of flags) ONE_SHOT_ACTIONS[flag]()

  const url = new URL(window.location.href)
  const rest = url.searchParams.getAll('mock').filter((flag) => !flags.includes(flag))
  url.searchParams.delete('mock')
  for (const flag of rest) url.searchParams.append('mock', flag)
  window.history.replaceState(window.history.state, '', url)
}

runOneShotActions()
