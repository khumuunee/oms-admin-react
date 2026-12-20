import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useUpdateOrder } from '@/hooks/useOrders'
import { ORDER_NEXT_STEPS, draftToOrderInput, orderToDraftValues, toOrderLines } from '@/lib/orderForm'
import type { Customer } from '@/types/customer'
import type { Order, OrderNextStep } from '@/types/order'
import type { Product } from '@/types/product'

export interface UseOrderEditorOptions {
  order: Order
  customers: Customer[]
  products: Product[]
  /** Амжилттай хадгалсны дараа. `step` нь төлөв шилжүүлсэн бол өгөгдөнө. */
  onSaved: (order: Order, step?: OrderNextStep) => void
}

/** Байгаа захиалгыг засах формын төлөв ба хадгалах үйлдэл (хуудас болон sheet-д). */
export function useOrderEditor({ order, customers, products, onSaved }: UseOrderEditorOptions) {
  const updateOrder = useUpdateOrder()
  const draft = useOrderDraft(orderToDraftValues(order))

  // Хүлээлцсэн захиалгыг зөвхөн харна (засах бол эхлээд жагсаалтаас "Буцаах").
  const readOnly = order.status === 'handed-over'
  // Жагсаалтаас хасагдсан харилцагч өөр хүнээр солигдохоос сэргийлж захиалгынхыг нь нэмнэ.
  const allCustomers = customers.some((c) => c.id === order.customer.id) ? customers : [order.customer, ...customers]
  const customer = allCustomers.find((c) => c.id === draft.customerId) ?? order.customer
  const lines = toOrderLines(draft.items, products, order.items)
  const nextStep = ORDER_NEXT_STEPS[order.status]

  /** Формын өөрчлөлтийг хадгална; `step` өгвөл төлөвийг нь хамт шилжүүлнэ. */
  const submit = (step?: OrderNextStep) => {
    if (lines.length === 0) return
    updateOrder.mutate(
      { id: order.id, input: draftToOrderInput({ note: draft.note, status: step?.status ?? draft.status }, customer.id, lines) },
      { onSuccess: (saved) => onSaved(saved, step) },
    )
  }

  return { draft, readOnly, allCustomers, customer, lines, nextStep, submit, updateOrder }
}
