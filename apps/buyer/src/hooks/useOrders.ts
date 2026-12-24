import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSession } from '@/hooks/useAuth'
import { productKeys } from '@/hooks/useProducts'
import { sessionStore } from '@/lib/sessionStore'
import { createOrder, getMyOrder, getMyOrders, updateOrder } from '@/services/orderService'
import type { OrderInput } from '@/types/order'

/** Хэрэглэгчийн id-г агуулна: өөр tab-д хэрэглэгч солигдоход өмнөх хүний захиалга харагдахгүй. */
export const orderKeys = {
  all: (userId?: string) => ['orders', userId] as const,
  list: (userId?: string) => [...orderKeys.all(userId), 'list'] as const,
  detail: (userId: string | undefined, id: string) => [...orderKeys.all(userId), 'detail', id] as const,
}

export function useMyOrders() {
  const userId = useSession()?.user.id
  return useQuery({
    queryKey: orderKeys.list(userId),
    queryFn: async () => getMyOrders(sessionStore.require().csrfToken),
    enabled: userId !== undefined,
  })
}

/** gcTime 0: формын анхны утга хуучирсан cache-ээс (ж: админ өөрчилсөн) үүсэхээс сэргийлнэ. */
export function useMyOrder(id: string) {
  const userId = useSession()?.user.id
  return useQuery({
    queryKey: orderKeys.detail(userId, id),
    queryFn: async () => getMyOrder(sessionStore.require().csrfToken, id),
    enabled: userId !== undefined,
    gcTime: 0,
  })
}

/** Алдаа гарвал каталогийг шинэчилнэ: бараа дууссан байж болно. */
export function useCreateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: OrderInput) => {
      const { csrfToken, user } = sessionStore.require()
      const order = await createOrder(csrfToken, input)
      void queryClient.invalidateQueries({ queryKey: orderKeys.all(user.id) })
      return order
    },
    onError: () => queryClient.invalidateQueries({ queryKey: productKeys.list() }),
  })
}

/** Алдаа гарвал захиалгыг ч шинэчилнэ: админ баталгаажуулсан бол засах боломжгүй болсон байна. */
export function useUpdateOrder(id: string) {
  const queryClient = useQueryClient()
  const userId = useSession()?.user.id
  return useMutation({
    mutationFn: async (input: OrderInput) => updateOrder(sessionStore.require().csrfToken, id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: orderKeys.all(userId) })
    },
    onError: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: orderKeys.all(userId) }),
        queryClient.invalidateQueries({ queryKey: productKeys.list() }),
      ]),
  })
}
