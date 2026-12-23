import { useSyncExternalStore } from 'react'
import { clampQuantity } from '@oms/shared/lib/orders'
import type { OrderItemInput } from '@oms/shared/types/order'
import { useSession } from '@/hooks/useAuth'
import { cartStore } from '@/lib/cartStore'

/** Нэвтэрсэн хэрэглэгчийн сагс. */
export function useCart() {
  const userId = useSession()?.user.id
  const items = useSyncExternalStore(cartStore.subscribe, () => cartStore.getItems(userId))

  const update = (change: (items: OrderItemInput[]) => OrderItemInput[]) => {
    if (userId) cartStore.setItems(userId, change(cartStore.getItems(userId)))
  }

  return {
    items,
    getQuantity: (productId: string) => items.find((i) => i.productId === productId)?.quantity ?? 0,
    /** Аль хэдийн нэмсэн бараа бол тоог нь 1-ээр өсгөнө. */
    addItem: (productId: string) =>
      update((prev) =>
        prev.some((i) => i.productId === productId)
          ? prev.map((i) => (i.productId === productId ? { ...i, quantity: clampQuantity(i.quantity + 1) } : i))
          : [...prev, { productId, quantity: 1 }],
      ),
    setQuantity: (productId: string, quantity: number) =>
      update((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: clampQuantity(quantity) } : i))),
    removeItems: (productIds: string[]) => update((prev) => prev.filter((i) => !productIds.includes(i.productId))),
  }
}
