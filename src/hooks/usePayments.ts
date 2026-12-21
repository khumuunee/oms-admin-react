import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { orderKeys } from '@/hooks/useOrders'
import { shipmentKeys } from '@/hooks/useShipments'
import { approvePayment, getPayment, getPayments, returnPayment } from '@/services/paymentService'

export const paymentKeys = {
  all: ['payments'] as const,
  list: () => [...paymentKeys.all, 'list'] as const,
  detail: (id: string) => [...paymentKeys.all, 'detail', id] as const,
}

export function usePayments() {
  return useQuery({ queryKey: paymentKeys.list(), queryFn: getPayments })
}

export function usePayment(id: string) {
  return useQuery({ queryKey: paymentKeys.detail(id), queryFn: () => getPayment(id) })
}

/** Захиалгын төлбөрийн төлөв өөрчлөгддөг тул захиалга агуулсан cache-үүдийг ч дахин ачаална. */
export function useApprovePayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => approvePayment(id),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: paymentKeys.all }),
        queryClient.invalidateQueries({ queryKey: orderKeys.all }),
        queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
      ]),
  })
}

interface ReturnPaymentVars {
  id: string
  reason: string
}

export function useReturnPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, reason }: ReturnPaymentVars) => returnPayment(id, reason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: paymentKeys.all }),
  })
}
