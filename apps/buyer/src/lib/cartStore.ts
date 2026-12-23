import { clampQuantity } from '@oms/shared/lib/orders'
import type { OrderItemInput } from '@oms/shared/types/order'

const KEY_PREFIX = 'oms-buyer.cart.'
const EMPTY: OrderItemInput[] = []

function isCartItem(value: unknown): value is OrderItemInput {
  const item = value as Partial<OrderItemInput> | null
  return typeof item?.productId === 'string' && Number.isInteger(item.quantity)
}

/** Эвдэрсэн утгыг хоосон сагс гэж үзнэ. */
function read(userId: string): OrderItemInput[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY_PREFIX + userId) ?? '[]')
    if (!Array.isArray(value)) return EMPTY
    return value
      .filter(isCartItem)
      .map(({ productId, quantity }) => ({ productId, quantity: clampQuantity(quantity) }))
  } catch {
    return EMPTY
  }
}

/**
 * Сагсны глобал store. Хэрэглэгч тус бүрийн сагс `localStorage`-д тусдаа хадгалагдана.
 * Үнэ, нэр хадгалахгүй — үргэлж каталогоос авна.
 */
const carts = new Map<string, OrderItemInput[]>()
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())

// Өөр tab-д сагс өөрчлөгдөхөд дагуулна (`key` null: storage бүхэлдээ цэвэрлэгдсэн).
window.addEventListener('storage', (e) => {
  if (e.key === null) carts.clear()
  else if (e.key.startsWith(KEY_PREFIX)) carts.delete(e.key.slice(KEY_PREFIX.length))
  else return
  emit()
})

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  /** Өөрчлөгдөөгүй бол ижил reference буцаана (`useSyncExternalStore`). */
  getItems(userId: string | undefined): OrderItemInput[] {
    if (!userId) return EMPTY
    let items = carts.get(userId)
    if (!items) {
      items = read(userId)
      carts.set(userId, items)
    }
    return items
  },
  setItems(userId: string, items: OrderItemInput[]) {
    carts.set(userId, items)
    try {
      localStorage.setItem(KEY_PREFIX + userId, JSON.stringify(items))
    } catch {
      // Storage хаалттай бол зөвхөн санах ойд хадгална.
    }
    emit()
  },
}
