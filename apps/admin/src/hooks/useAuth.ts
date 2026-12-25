import { useSyncExternalStore } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ChangePinInput } from '@oms/shared/types/pin'
import { setRememberedPhone } from '@/lib/rememberedPhone'
import { sessionStore } from '@/lib/sessionStore'
import { changePin, checkPhone, login } from '@/services/authService'
import type { LoginInput, Session } from '@/types/auth'

/** Нэвтрээгүй бол `null`. */
export function useSession(): Session | null {
  return useSyncExternalStore(sessionStore.subscribe, sessionStore.getSnapshot)
}

export function useCheckPhone() {
  return useMutation({ mutationFn: (phone: string) => checkPhone(phone) })
}

interface LoginVars extends LoginInput {
  /** Browser хаасны дараа ч нэвтэрсэн хэвээр байлгаж, дугаарыг санана. */
  remember: boolean
}

/** gcTime 0: PIN mutation cache-д үлдэхээс сэргийлнэ. */
export function useLogin() {
  return useMutation({
    mutationFn: ({ phone, pin }: LoginVars) => login({ phone, pin }),
    onSuccess: (session, { phone, remember }) => {
      setRememberedPhone(remember ? phone : null)
      sessionStore.set(session, remember)
    },
    gcTime: 0,
  })
}

export function useChangePin() {
  return useMutation({
    mutationFn: async (input: ChangePinInput) => {
      const session = sessionStore.getSnapshot()
      if (!session) throw new Error('Нэвтрээгүй байна')
      return changePin(session.token, input)
    },
    gcTime: 0,
  })
}

/** Session болон өмнөх хэрэглэгчийн cache-ийг цэвэрлэнэ; `RequireAuth` нь `/login` руу шилжүүлнэ. */
export function useLogout() {
  const queryClient = useQueryClient()
  return () => {
    sessionStore.clear()
    queryClient.clear()
  }
}
