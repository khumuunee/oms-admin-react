import { useState } from 'react'
import { clampQuantity } from '@oms/shared/lib/orders'
import type { OrderItemInput, OrderPaymentStatus, OrderStatus } from '@oms/shared/types/order'
import { EMPTY_ORDER_DRAFT } from '@/lib/orderForm'
import type { OrderDraftValues } from '@/types/order'

/** Захиалга үүсгэх / засах формын local төлөв. */
export function useOrderDraft(initial: OrderDraftValues = EMPTY_ORDER_DRAFT) {
  const [customerId, setCustomerId] = useState(initial.customerId)
  const [status, setStatus] = useState<OrderStatus>(initial.status)
  const [paymentStatus, setPaymentStatus] = useState<OrderPaymentStatus>(initial.paymentStatus)
  const [note, setNote] = useState(initial.note)
  const [items, setItems] = useState<OrderItemInput[]>(initial.items)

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

  return {
    customerId,
    setCustomerId,
    status,
    setStatus,
    paymentStatus,
    setPaymentStatus,
    note,
    setNote,
    items,
    addItem,
    setQuantity,
    removeItem,
  }
}

export type OrderDraft = ReturnType<typeof useOrderDraft>
