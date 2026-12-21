import type { Session } from '@/types/auth'

const STORAGE_KEY = 'oms.session'

function isSession(value: unknown): value is Session {
  const session = value as Partial<Session> | null
  return (
    typeof session?.token === 'string' &&
    typeof session.user?.id === 'string' &&
    typeof session.user.name === 'string' &&
    typeof session.user.phone === 'string'
  )
}

/** Эвдэрсэн эсвэл байхгүй утгыг нэвтрээгүй гэж үзнэ. */
function readSession(): Session | null {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')
    return isSession(value) ? value : null
  } catch {
    return null
  }
}

/** Нэвтрэлтийн глобал store. Browser (tab) хаах хүртэл `sessionStorage`-д хадгална. */
let session = readSession()
const listeners = new Set<() => void>()

function update(next: Session | null) {
  session = next
  try {
    if (next) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    else sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage хаалттай бол зөвхөн санах ойд хадгална.
  }
  listeners.forEach((listener) => listener())
}

export const sessionStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot: () => session,
  set: (next: Session) => update(next),
  clear: () => update(null),
}
