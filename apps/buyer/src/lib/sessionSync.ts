import type { QueryClient } from '@tanstack/react-query'
import { AuthError, isAuthError } from '@/lib/authError'
import { sessionStore } from '@/lib/sessionStore'
import { getSession } from '@/services/authService'
import type { SessionEndReason } from '@/types/auth'

function getEndReason(error: unknown): SessionEndReason | undefined {
  if (!(error instanceof AuthError)) return undefined
  return error.code === 'session-expired' || error.code === 'device-revoked' ? error.code : undefined
}

/** Session-ийг серверээс дахин уншина. Хэрэглэгч солигдсон бол өмнөх хүний cache-ийг цэвэрлэнэ. */
export async function syncSession(queryClient: QueryClient): Promise<void> {
  const before = sessionStore.getSnapshot()
  try {
    const session = await getSession()
    // Хүлээх зуур энэ tab-д нэвтэрсэн / гарсан бол хуучин хариуг хэрэгсэхгүй.
    if (sessionStore.getSnapshot() !== before) return
    const isSameUser = session?.user.id === before.session?.user.id
    sessionStore.sync({ status: 'ready', session, endReason: session ? undefined : before.endReason })
    if (!isSameUser) queryClient.clear()
  } catch (error) {
    if (sessionStore.getSnapshot() !== before) return
    const endReason = getEndReason(error)
    if (endReason) {
      sessionStore.sync({ status: 'ready', session: null, endReason })
      queryClient.clear()
    } else if (before.status !== 'ready') {
      sessionStore.sync({ ...before, status: 'error' })
    }
  }
}

/** Бүх query, mutation-ий алдаанд дуудагдана: session хүчингүй болсон бол нэвтрэх хуудас руу шилжүүлнэ. */
export function handleSessionError(error: unknown, queryClient: QueryClient) {
  if (isAuthError(error, 'session-changed')) {
    void syncSession(queryClient)
    return
  }
  const endReason = getEndReason(error)
  // Зэрэг явсан хэд хэдэн дуудлагын эхнийх нь л үйлчилнэ; өөрөө гарсны дараах хоцорсон алдааг хэрэгсэхгүй.
  if (!endReason || !sessionStore.getSnapshot().session) return
  sessionStore.set(null, endReason)
  queryClient.clear()
}
