import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import type { Order, OrderStatus } from '@oms/shared/types/order'
import {
  createOrder,
  getNextOrderCode,
  getOrder,
  getOrders,
  updateOrder,
  updateOrderStatus,
} from '@/services/orderService'
import type { HandoverPayment, OrderInput } from '@/types/order'

export const orderKeys = {
  all: ['orders'] as const,
  list: () => [...orderKeys.all, 'list'] as const,
  nextCode: () => [...orderKeys.all, 'next-code'] as const,
  detail: (id: string) => [...orderKeys.all, 'detail', id] as const,
}

export function useOrders() {
  return useQuery({ queryKey: orderKeys.list(), queryFn: getOrders })
}

/** gcTime 0: формын анхны утга хуучирсан cache-ээс (ж: төлөв нь өөрчлөгдсөн) үүсэхээс сэргийлнэ. */
export function useOrder(id: string) {
  return useQuery({ queryKey: orderKeys.detail(id), queryFn: () => getOrder(id), gcTime: 0 })
}

/** gcTime 0: өмнөх захиалгын хуучирсан дугаар түр харагдахаас сэргийлнэ. */
export function useNextOrderCode() {
  return useQuery({ queryKey: orderKeys.nextCode(), queryFn: getNextOrderCode, gcTime: 0 })
}

/** Шинэчлэгдсэн захиалгыг жагсаалтын cache-д шууд тусгана. */
function syncOrderInList(queryClient: QueryClient, order: Order) {
  queryClient.setQueryData<Order[]>(orderKeys.list(), (old) => old?.map((o) => (o.id === order.id ? order : o)))
  return queryClient.invalidateQueries({ queryKey: orderKeys.list() })
}

interface UpdateOrderStatusVars {
  id: string
  status: OrderStatus
  /** «Шууд төлөх» захиалгыг хүлээлцэх үед заавал */
  payment?: HandoverPayment
}

/**
 * Зориуд optimistic биш: төлөв солигдоход товчнууд байраа сольдог тул давхар дарахад
 * "Баталгаажуулах"-ын дараа "Хүлээлцэх" санамсаргүй дарагдахаас сэргийлж хариуг хүлээнэ.
 */
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status, payment }: UpdateOrderStatusVars) => updateOrderStatus(id, status, payment),
    onSuccess: (order) => syncOrderInList(queryClient, order),
  })
}

interface UpdateOrderVars {
  id: string
  input: OrderInput
}

export function useUpdateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateOrderVars) => updateOrder(id, input),
    onSuccess: (order) => syncOrderInList(queryClient, order),
  })
}

export function useCreateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: OrderInput) => createOrder(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: orderKeys.list() }),
  })
}
