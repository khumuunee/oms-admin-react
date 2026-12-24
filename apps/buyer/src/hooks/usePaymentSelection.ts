import { useState } from 'react'
import type { PaymentOrder } from '@oms/shared/types/payment'

/** Төлөх захиалгын сонголт. Жагсаалтаас алга болсон захиалга сонголтоос өөрөө хасагдана. */
export function usePaymentSelection(orders: PaymentOrder[]) {
  const [ids, setIds] = useState<string[]>([])
  const selected = orders.filter((o) => ids.includes(o.orderId))

  const toggle = (id: string) => setIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  const toggleAll = () => setIds(selected.length === orders.length ? [] : orders.map((o) => o.orderId))

  return { selected, toggle, toggleAll }
}
