import { useState } from 'react'
import { applyItemSelection, clampQuantity } from '@oms/shared/lib/orders'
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

  /** "Бараа нэмэх" цонхны сонголтыг тусгана. `selectableIds`: цонхонд харагдсан бараанууд. */
  const applySelection = (selected: OrderItemInput[], selectableIds: string[]) =>
    setItems((prev) => applyItemSelection(prev, selected, selectableIds))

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
    applySelection,
    setQuantity,
    removeItem,
  }
}

export type OrderDraft = ReturnType<typeof useOrderDraft>
