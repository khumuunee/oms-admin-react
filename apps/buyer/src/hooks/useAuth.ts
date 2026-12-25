import { useEffect, useSyncExternalStore } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ChangePinInput } from '@oms/shared/types/pin'
import { setRememberedPhone } from '@/lib/rememberedPhone'
import { sessionStore, type SessionState } from '@/lib/sessionStore'
import { syncSession } from '@/lib/sessionSync'
import { changePin, checkPhone, createPin, login, logout } from '@/services/authService'
import type { LoginInput, Session } from '@/types/auth'

export function useSessionState(): SessionState {
  return useSyncExternalStore(sessionStore.subscribe, sessionStore.getSnapshot)
}

/** Нэвтрээгүй бол `null`. */
export function useSession(): Session | null {
  return useSessionState().session
}

/** Апп нээгдэхэд болон өөр tab-д өөрчлөгдөхөд session-ийг серверээс уншина (`RootLayout`-д нэг удаа). */
export function useSessionSync() {
  const queryClient = useQueryClient()
  useEffect(() => {
    void syncSession(queryClient)
    return sessionStore.onRemoteChange(() => void syncSession(queryClient))
  }, [queryClient])

  return {
    retry: () => {
      sessionStore.sync({ status: 'loading', session: null })
      void syncSession(queryClient)
    },
  }
}

export function useCheckPhone() {
  return useMutation({ mutationFn: (phone: string) => checkPhone(phone) })
}

interface LoginVars extends LoginInput {
  /** Дараагийн удаа дугаарыг бөглөж өгнө (session-ий хугацаанд нөлөөлөхгүй). */
  remember: boolean
}

function startSession(session: Session, { phone, remember }: LoginVars) {
  setRememberedPhone(remember ? phone : null)
  sessionStore.set(session)
}

/** gcTime 0: PIN mutation cache-д үлдэхээс сэргийлнэ. */
export function useLogin() {
  return useMutation({
    mutationFn: ({ phone, pin }: LoginVars) => login({ phone, pin }),
    onSuccess: startSession,
    gcTime: 0,
  })
}

/** PIN үүсгээд шууд нэвтэрнэ. */
export function useCreatePin() {
  return useMutation({
    mutationFn: ({ phone, pin }: LoginVars) => createPin({ phone, pin }),
    onSuccess: startSession,
    gcTime: 0,
  })
}

export function useChangePin() {
  return useMutation({
    mutationFn: async (input: ChangePinInput) => changePin(sessionStore.require().csrfToken, input),
    gcTime: 0,
  })
}

/**
 * Сервер баталсны дараа л session, өмнөх хэрэглэгчийн cache-ийг цэвэрлэнэ: cookie-г frontend устгаж чадахгүй тул
 * амжилтгүй үед "гарсан" мэт харуулбал reload хийхэд буцаад нэвтэрсэн байна.
 */
export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async () => logout(sessionStore.require().csrfToken),
    onSuccess: () => {
      sessionStore.set(null)
      queryClient.clear()
    },
  })
}
