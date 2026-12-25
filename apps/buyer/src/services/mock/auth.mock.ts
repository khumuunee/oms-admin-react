/**
 * ТҮР MOCK НЭВТРЭЛТ — BE (Hono API) холбогдох үед устгана. Жинхэнэ хамгаалалт БИШ.
 * Туршилтын дугаар, `?mock=` үйлдлүүдийг `db.mock.ts`-ээс харна уу.
 *  - `?mock=auth-error` — сүлжээний алдаа буцаана
 */
import type { ChangePinInput } from '@oms/shared/types/pin'
import { AuthError } from '@/lib/authError'
import { toAccessRequest } from '@/services/mock/accessRequests.mock'
import {
  clearSessionCookie,
  findAccount,
  findApproval,
  findLatestRequest,
  getDeviceId,
  getSessionId,
  startSession,
  withDb,
  type MockAccount,
  type MockDb,
} from '@/services/mock/db.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { LoginInput, PhoneStatus, Session } from '@/types/auth'

const MAX_ATTEMPTS = 5
const LOCK_MS = 5 * 60 * 1000

async function request() {
  await delay(300)
  if (hasMockFlag('auth-error')) throw new Error('Mock: нэвтрэлтийн алдаа')
}

function verifyPin(account: MockAccount, pin: string) {
  if (Date.now() < account.lockedUntil) throw new AuthError('locked')
  if (account.pin === pin) {
    account.failedAttempts = 0
    return
  }
  account.failedAttempts += 1
  if (account.failedAttempts >= MAX_ATTEMPTS) {
    account.failedAttempts = 0
    account.lockedUntil = Date.now() + LOCK_MS
    throw new AuthError('locked')
  }
  throw new AuthError('wrong-pin')
}

/** Дугаар бүртгэлтэй, энэ төхөөрөмж түүнд зөвшөөрөгдсөн байх ёстой. */
function findApproved(db: MockDb, phone: string) {
  const account = findAccount(db, phone)
  if (!account) throw new AuthError('phone-not-found')
  const approval = findApproval(db, account.user.id, getDeviceId())
  if (!approval) throw new AuthError('device-not-approved')
  return { account, approval }
}

/** Cookie-ийн session + төхөөрөмжийн зөвшөөрлийг хоёуланг шалгана. */
function findSession(db: MockDb) {
  const session = db.sessions.find((s) => s.id === getSessionId())
  if (!session || session.expiresAt <= Date.now()) throw new AuthError('session-expired')
  const account = db.accounts.find((a) => a.user.id === session.customerId)
  if (!account || session.deviceId !== getDeviceId() || !findApproval(db, session.customerId, session.deviceId)) {
    throw new AuthError('device-revoked')
  }
  return { session, account }
}

function requireAccount(db: MockDb, csrfToken: string): MockAccount {
  const { session, account } = findSession(db)
  if (session.csrfToken !== csrfToken) throw new AuthError('session-changed')
  return account
}

/** Хамгаалалттай бусад mock "сервер"-т: харилцагчийн id-г буцаана. */
export const mockRequireUserId = (csrfToken: string): string =>
  withDb((db) => requireAccount(db, csrfToken).user.id)

const login = (db: MockDb, { user }: MockAccount): Session => ({
  csrfToken: startSession(db, user.id).csrfToken,
  user: { ...user },
})

export async function mockGetSession(): Promise<Session | null> {
  await delay(150)
  if (hasMockFlag('auth-error')) throw new Error('Mock: нэвтрэлтийн алдаа')
  if (!getSessionId()) return null
  try {
    return withDb((db) => {
      const { session, account } = findSession(db)
      return { csrfToken: session.csrfToken, user: { ...account.user } }
    })
  } catch (error) {
    clearSessionCookie()
    throw error
  }
}

export async function mockCheckPhone(phone: string): Promise<PhoneStatus> {
  await request()
  return withDb((db) => {
    const account = findAccount(db, phone)
    const latest = findLatestRequest(db, phone, getDeviceId())

    if (!account) return latest ? { status: 'request' } : { status: 'not-found' }

    const approval = findApproval(db, account.user.id, getDeviceId())
    if (approval && account.pin !== null) {
      const isRecent = latest && latest.expiresAt > Date.now() && (latest.status === 'new' || latest.status === 'returned')
      return { status: 'active', request: isRecent ? toAccessRequest(latest) : undefined }
    }
    if (approval?.canCreatePin) return { status: 'pin-required' }
    // Шийдвэрлэгдсэн хүсэлтээс дахин илгээх боломжтойг нь л харуулна (ж: дууссан `register` бүртгэлтэй дугаарт хамаагүй).
    const canResend = latest?.type === 'device' || (latest?.type === 'pin-reset' && account.pin !== null)
    const isRelevant = latest?.status === 'new' || (latest && latest.status !== 'approved' && canResend)
    return isRelevant ? { status: 'request' } : { status: 'device-unknown', canResetPin: account.pin !== null }
  })
}

export async function mockLogin({ phone, pin }: LoginInput): Promise<Session> {
  await request()
  return withDb((db) => {
    const { account } = findApproved(db, phone)
    verifyPin(account, pin)
    return login(db, account)
  })
}

export async function mockCreatePin({ phone, pin }: LoginInput): Promise<Session> {
  await request()
  return withDb((db) => {
    const { account, approval } = findApproved(db, phone)
    if (account.pin !== null || !approval.canCreatePin) throw new AuthError('pin-setup-invalid')
    account.pin = pin
    for (const a of db.approvals) if (a.customerId === account.user.id) a.canCreatePin = false
    return login(db, account)
  })
}

export async function mockChangePin(csrfToken: string, { currentPin, newPin }: ChangePinInput): Promise<void> {
  await request()
  withDb((db) => {
    const account = requireAccount(db, csrfToken)
    verifyPin(account, currentPin)
    account.pin = newPin
  })
}

/** Device cookie, зөвшөөрлийг хөндөхгүй. */
export async function mockLogout(csrfToken: string): Promise<void> {
  await request()
  withDb((db) => {
    requireAccount(db, csrfToken)
    db.sessions = db.sessions.filter((s) => s.id !== getSessionId())
  })
  clearSessionCookie()
}
