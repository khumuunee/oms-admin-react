import { AuthError } from '@/lib/authError'
import type { Session, SessionEndReason } from '@/types/auth'

/** `loading` — серверээс шалгаж байна, `error` — шалгаж чадсангүй (сүлжээ) */
export type SessionStatus = 'loading' | 'error' | 'ready'

export interface SessionState {
  status: SessionStatus
  /** Нэвтрээгүй бол `null` */
  session: Session | null
  /** Session албадан дууссан шалтгаан; дараагийн нэвтрэлт хүртэл */
  endReason?: SessionEndReason
}

/** Хуучин хувилбар session-ийг storage-д хадгалдаг байсан. */
function removeLegacySession() {
  try {
    localStorage.removeItem('oms-buyer.session')
    sessionStorage.removeItem('oms-buyer.session')
  } catch {
    // Storage хаалттай бол цэвэрлэх зүйлгүй.
  }
}
removeLegacySession()

/**
 * Нэвтэрсэн хэрэглэгч, зөвхөн санах ойд. Session нь HttpOnly cookie-д тул апп нээгдэх бүрд
 * `useSessionSync` серверээс уншина. Бусад tab-д өөрчлөлтийг мэдэгдэнэ.
 */
let state: SessionState = { status: 'loading', session: null }
const listeners = new Set<() => void>()
const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('oms-buyer.session')

function update(next: SessionState) {
  state = next
  listeners.forEach((listener) => listener())
}

export const sessionStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot: () => state,
  /** API дуудлагад: нэвтрээгүй бол алдаа шиднэ. */
  require(): Session {
    if (!state.session) throw new AuthError('session-expired')
    return state.session
  },
  /** Серверээс уншсан төлөв (бусад tab-д мэдэгдэхгүй). */
  sync: update,
  /** Энэ tab-д нэвтэрсэн / гарсан. */
  set(session: Session | null, endReason?: SessionEndReason) {
    update({ status: 'ready', session, endReason })
    channel?.postMessage(null)
  },
  /** Өөр tab-д нэвтэрсэн / гарсан үед. */
  onRemoteChange(listener: () => void) {
    channel?.addEventListener('message', listener)
    return () => channel?.removeEventListener('message', listener)
  },
}
