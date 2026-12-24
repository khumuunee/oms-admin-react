import { useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSession } from '@/hooks/useAuth'
import { orderKeys, useMyOrders } from '@/hooks/useOrders'
import { getCreditSummary } from '@/lib/payments'
import { sessionStore } from '@/lib/sessionStore'
import { createPayment, getBankAccount, getMyPayment, getMyPayments } from '@/services/paymentService'
import type { PaymentInput } from '@/types/payment'

/** Хэрэглэгчийн id-г агуулна (`orderKeys`-тэй ижил шалтгаанаар). */
export const paymentKeys = {
  all: (userId?: string) => ['payments', userId] as const,
  list: (userId?: string) => [...paymentKeys.all(userId), 'list'] as const,
  detail: (userId: string | undefined, id: string) => [...paymentKeys.all(userId), 'detail', id] as const,
  bankAccount: (userId?: string) => ['payment-account', userId] as const,
}

export function useMyPayments() {
  const userId = useSession()?.user.id
  return useQuery({
    queryKey: paymentKeys.list(userId),
    queryFn: async () => getMyPayments(sessionStore.require().csrfToken),
    enabled: userId !== undefined,
  })
}

export function useMyPayment(id: string) {
  const userId = useSession()?.user.id
  return useQuery({
    queryKey: paymentKeys.detail(userId, id),
    queryFn: async () => getMyPayment(sessionStore.require().csrfToken, id),
    enabled: userId !== undefined,
  })
}

export function useBankAccount() {
  const userId = useSession()?.user.id
  return useQuery({
    queryKey: paymentKeys.bankAccount(userId),
    queryFn: async () => getBankAccount(sessionStore.require().csrfToken),
    enabled: userId !== undefined,
  })
}

/** Үлдэгдэл ба төлөх захиалгууд. Захиалга, хүсэлт хоёул ачаалагдсаны дараа л `summary` гарна. */
export function useCreditSummary() {
  const orders = useMyOrders()
  const payments = useMyPayments()
  const summary = useMemo(
    () => (orders.data && payments.data ? getCreditSummary(orders.data, payments.data) : undefined),
    [orders.data, payments.data],
  )
  return { summary, isError: orders.isError || payments.isError }
}

/** Алдаа гарсан ч шинэчилнэ: захиалга өөр хүсэлтэд орсон эсвэл төлөв нь өөрчлөгдсөн байж болно. */
export function useCreatePayment() {
  const queryClient = useQueryClient()
  const userId = useSession()?.user.id
  return useMutation({
    mutationFn: async (input: PaymentInput) => createPayment(sessionStore.require().csrfToken, input),
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: paymentKeys.all(userId) })
      void queryClient.invalidateQueries({ queryKey: orderKeys.all(userId) })
    },
  })
}
