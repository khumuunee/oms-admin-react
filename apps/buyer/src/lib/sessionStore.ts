import type { Session } from '@/types/auth'

const STORAGE_KEY = 'oms-buyer.session'

function isSession(value: unknown): value is Session {
  const session = value as Partial<Session> | null
  return (
    typeof session?.token === 'string' &&
    typeof session.user?.id === 'string' &&
    typeof session.user.name === 'string' &&
    typeof session.user.phone === 'string' &&
    typeof session.user.market === 'string' &&
    typeof session.user.stall === 'string'
  )
}

/** Эвдэрсэн эсвэл байхгүй утгыг нэвтрээгүй гэж үзнэ. */
function readSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(STORAGE_KEY)
    const value: unknown = JSON.parse(raw ?? 'null')
    return isSession(value) ? value : null
  } catch {
    return null
  }
}

/**
 * Нэвтрэлтийн глобал store. "Намайг сана" сонгосон бол `localStorage`-д (гарах хүртэл),
 * үгүй бол `sessionStorage`-д (browser хаах хүртэл) хадгална.
 */
let session = readSession()
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())

function update(next: Session | null, remember = false) {
  session = next
  try {
    sessionStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(STORAGE_KEY)
    if (next) (remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage хаалттай бол зөвхөн санах ойд хадгална.
  }
  emit()
}

// Өөр tab-д нэвтрэх / гарахад энэ tab-ыг дагуулна (`key` null: storage бүхэлдээ цэвэрлэгдсэн).
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY && e.key !== null) return
  session = readSession()
  emit()
})

export const sessionStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot: () => session,
  /** API дуудлагад: нэвтрээгүй бол алдаа шиднэ. */
  require(): Session {
    if (!session) throw new Error('Нэвтрээгүй байна')
    return session
  },
  set: (next: Session, remember: boolean) => update(next, remember),
  clear: () => update(null),
}
