import { useState } from 'react'
import { applyItemSelection, clampQuantity, toOrderLines } from '@oms/shared/lib/orders'
import type { OrderItemInput } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import type { BuyerPaymentChoice, EditableOrder, OrderInput } from '@/types/order'

/** Захиалга үүсгэх / засах формын local төлөв. Засах үед `order` дамжуулна. */
export function useOrderDraft(products: Product[], order?: EditableOrder) {
  const [payment, setPayment] = useState<BuyerPaymentChoice>(order?.paymentStatus ?? 'direct')
  const [note, setNote] = useState(order?.note ?? '')
  const [items, setItems] = useState<OrderItemInput[]>(
    () => order?.items.map(({ productId, quantity }) => ({ productId, quantity })) ?? [],
  )

  /** "Бараа нэмэх" цонхны сонголтыг тусгана. `selectableIds`: цонхонд харагдсан бараанууд. */
  const applySelection = (selected: OrderItemInput[], selectableIds: string[]) =>
    setItems((prev) => applyItemSelection(prev, selected, selectableIds))

  const setQuantity = (productId: string, quantity: number) =>
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: clampQuantity(quantity) } : i)))

  const removeItems = (productIds: string[]) => setItems((prev) => prev.filter((i) => !productIds.includes(i.productId)))

  const originalItems = order?.items ?? []
  const lines = toOrderLines(items, products, originalItems)
  // Нэмсний дараа дууссан, эсвэл каталогоос хасагдсан (мөр нь ч харагдахгүй) бараанууд
  const blockedIds = items
    .map((i) => i.productId)
    .filter(
      (id) => !originalItems.some((i) => i.productId === id) && !products.some((p) => p.id === id && p.inStock),
    )

  return {
    payment,
    setPayment,
    note,
    setNote,
    items,
    applySelection,
    setQuantity,
    removeItems,
    lines,
    blockedIds,
    /** Дүнд тооцох, захиалах боломжтой мөрүүд */
    validLines: lines.filter((l) => !blockedIds.includes(l.productId)),
    canSubmit: items.length > 0 && blockedIds.length === 0,
    toInput: (): OrderInput => ({ paymentStatus: payment, note: note.trim() || undefined, items }),
  }
}

export type OrderDraft = ReturnType<typeof useOrderDraft>
