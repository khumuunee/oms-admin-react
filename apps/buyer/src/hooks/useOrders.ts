import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSession } from '@/hooks/useAuth'
import { productKeys } from '@/hooks/useProducts'
import { cartStore } from '@/lib/cartStore'
import { sessionStore } from '@/lib/sessionStore'
import { createOrder, getMyOrder, getMyOrders } from '@/services/orderService'
import type { CreateOrderInput } from '@/types/order'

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
    queryFn: async () => getMyOrders(sessionStore.require().token),
    enabled: userId !== undefined,
  })
}

export function useMyOrder(id: string) {
  const userId = useSession()?.user.id
  return useQuery({
    queryKey: orderKeys.detail(userId, id),
    queryFn: async () => getMyOrder(sessionStore.require().token, id),
    enabled: userId !== undefined,
  })
}

/** Амжилттай бол илгээсэн хэрэглэгчийн сагсыг хоослоно. Алдаа гарвал сагс хэвээр, каталог шинэчлэгдэнэ. */
export function useCreateOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: CreateOrderInput) => {
      const { token, user } = sessionStore.require()
      const order = await createOrder(token, input)
      cartStore.setItems(user.id, [])
      void queryClient.invalidateQueries({ queryKey: orderKeys.all(user.id) })
      return order
    },
    onError: () => queryClient.invalidateQueries({ queryKey: productKeys.list() }),
  })
}
