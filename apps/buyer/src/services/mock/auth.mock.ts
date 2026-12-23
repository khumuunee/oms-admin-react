/**
 * ТҮР MOCK НЭВТРЭЛТ — BE (Hono API) холбогдох үед устгана. Жинхэнэ хамгаалалт БИШ.
 *  - Туршилтын хэрэглэгч: 9911-4820 / PIN 1234, 9908-1564 / PIN 4321
 *  - `?mock=auth-error` — сүлжээний алдаа буцаана
 *  - Солисон PIN болон түгжээ refresh хийхэд анхны утгадаа буцна
 */
import { AuthError } from '@/lib/authError'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { AuthUser, ChangePinInput, LoginInput, Session } from '@/types/auth'

interface MockAccount {
  user: AuthUser
  pin: string
  failedAttempts: number
  lockedUntil: number
}

const MAX_ATTEMPTS = 5
const LOCK_MS = 5 * 60 * 1000
const TOKEN_PREFIX = 'mock-token-'

// Admin-ы mock харилцагчидтай (c-001, c-004) ижил хүмүүс.
const accounts: MockAccount[] = [
  {
    user: { id: 'c-001', name: 'Б. Батболд', phone: '99114820', market: 'Нарантуул 1', stall: '320А' },
    pin: '1234',
    failedAttempts: 0,
    lockedUntil: 0,
  },
  {
    user: { id: 'c-004', name: 'О. Мөнхцэцэг', phone: '99081564', market: 'Хархорин', stall: '86А' },
    pin: '4321',
    failedAttempts: 0,
    lockedUntil: 0,
  },
]

async function request() {
  await delay(300)
  if (hasMockFlag('auth-error')) throw new Error('Mock: нэвтрэлтийн алдаа')
}

function findByPhone(phone: string): MockAccount {
  const account = accounts.find((a) => a.user.phone === phone)
  if (!account) throw new AuthError('phone-not-found')
  return account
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

export async function mockCheckPhone(phone: string): Promise<void> {
  await request()
  findByPhone(phone)
}

export async function mockLogin({ phone, pin }: LoginInput): Promise<Session> {
  await request()
  const account = findByPhone(phone)
  verifyPin(account, pin)
  return { token: `${TOKEN_PREFIX}${account.user.id}`, user: { ...account.user } }
}

export async function mockChangePin(token: string, { currentPin, newPin }: ChangePinInput): Promise<void> {
  await request()
  const account = accounts.find((a) => `${TOKEN_PREFIX}${a.user.id}` === token)
  if (!account) throw new Error('Mock: token буруу')
  verifyPin(account, currentPin)
  account.pin = newPin
}

/** Бусад mock "сервер"-т: token-оос харилцагчийн id-г тогтооно. */
export function mockResolveUserId(token: string): string {
  const account = accounts.find((a) => `${TOKEN_PREFIX}${a.user.id}` === token)
  if (!account) throw new Error('Mock: token буруу')
  return account.user.id
}
