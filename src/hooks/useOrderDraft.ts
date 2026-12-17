import { useState } from 'react'
import { clampQuantity } from '@/lib/orders'
import type { OrderItemInput, OrderStatus } from '@/types/order'

/** Шинэ захиалгын формын local төлөв. */
export function useOrderDraft() {
  const [customerId, setCustomerId] = useState('')
  const [status, setStatus] = useState<OrderStatus>('new')
  const [note, setNote] = useState('')
  const [items, setItems] = useState<OrderItemInput[]>([])

  /** Аль хэдийн нэмсэн бараа бол тоог нь 1-ээр өсгөнө. */
  const addItem = (productId: string) =>
    setItems((prev) =>
      prev.some((i) => i.productId === productId)
        ? prev.map((i) => (i.productId === productId ? { ...i, quantity: clampQuantity(i.quantity + 1) } : i))
        : [...prev, { productId, quantity: 1 }],
    )

  const setQuantity = (productId: string, quantity: number) =>
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: clampQuantity(quantity) } : i)))

  const removeItem = (productId: string) => setItems((prev) => prev.filter((i) => i.productId !== productId))

  return { customerId, setCustomerId, status, setStatus, note, setNote, items, addItem, setQuantity, removeItem }
}
