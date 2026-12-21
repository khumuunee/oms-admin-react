import { useSyncExternalStore } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { sessionStore } from '@/lib/sessionStore'
import { changePin, checkPhone, login } from '@/services/authService'
import type { ChangePinInput, LoginInput, Session } from '@/types/auth'

/** Нэвтрээгүй бол `null`. */
export function useSession(): Session | null {
  return useSyncExternalStore(sessionStore.subscribe, sessionStore.getSnapshot)
}

export function useCheckPhone() {
  return useMutation({ mutationFn: (phone: string) => checkPhone(phone) })
}

/** gcTime 0: PIN mutation cache-д үлдэхээс сэргийлнэ. */
export function useLogin() {
  return useMutation({
    mutationFn: (input: LoginInput) => login(input),
    onSuccess: (session) => sessionStore.set(session),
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
