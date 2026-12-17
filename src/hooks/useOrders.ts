import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createOrder, getNextOrderCode, getOrders, updateOrderStatus } from '@/services/orderService'
import type { Order, OrderInput, OrderStatus } from '@/types/order'

export const orderKeys = {
  all: ['orders'] as const,
  list: () => [...orderKeys.all, 'list'] as const,
  nextCode: () => [...orderKeys.all, 'next-code'] as const,
}

export function useOrders() {
  return useQuery({ queryKey: orderKeys.list(), queryFn: getOrders })
}

/** gcTime 0: өмнөх захиалгын хуучирсан дугаар түр харагдахаас сэргийлнэ. */
export function useNextOrderCode() {
  return useQuery({ queryKey: orderKeys.nextCode(), queryFn: getNextOrderCode, gcTime: 0 })
}

interface UpdateOrderStatusVars {
  id: string
  status: OrderStatus
}

/**
 * Зориуд optimistic биш: төлөв солигдоход товчнууд байраа сольдог тул давхар дарахад
 * "Баталгаажуулах"-ын дараа "Хүлээлцэх" санамсаргүй дарагдахаас сэргийлж хариуг хүлээнэ.
 */
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: UpdateOrderStatusVars) => updateOrderStatus(id, status),
    onSuccess: (order) => {
      queryClient.setQueryData<Order[]>(orderKeys.list(), (old) => old?.map((o) => (o.id === order.id ? order : o)))
      return queryClient.invalidateQueries({ queryKey: orderKeys.list() })
    },
  })
}

export function useCreateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: OrderInput) => createOrder(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: orderKeys.list() }),
  })
}
