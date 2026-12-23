import { useState } from 'react'
import { toOrderLines } from '@oms/shared/lib/orders'
import type { Customer } from '@oms/shared/types/customer'
import type { Order } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useUpdateOrder } from '@/hooks/useOrders'
import { ORDER_NEXT_STEPS, draftToOrderInput, orderToDraftValues } from '@/lib/orderForm'
import { needsHandoverPayment } from '@/lib/orders'
import type { HandoverPayment, OrderNextStep } from '@/types/order'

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
  // Төлбөрийн асуултын хариуг хүлээж буй хадгалалт
  const [pendingHandover, setPendingHandover] = useState<{ step?: OrderNextStep } | null>(null)

  // Хүлээлцсэн захиалгыг зөвхөн харна (засах бол эхлээд жагсаалтаас "Буцаах").
  const readOnly = order.status === 'handed-over'
  // Жагсаалтаас хасагдсан харилцагч өөр хүнээр солигдохоос сэргийлж захиалгынхыг нь нэмнэ.
  const allCustomers = customers.some((c) => c.id === order.customer.id) ? customers : [order.customer, ...customers]
  const customer = allCustomers.find((c) => c.id === draft.customerId) ?? order.customer
  const lines = toOrderLines(draft.items, products, order.items)
  const nextStep = ORDER_NEXT_STEPS[order.status]

  /**
   * Формын өөрчлөлтийг хадгална; `step` өгвөл төлөвийг нь хамт шилжүүлнэ.
   * «Шууд төлөх» захиалгыг хүлээлцэхэд эхлээд төлбөрийг асууна (`answerHandover`).
   */
  const submit = (step?: OrderNextStep, payment?: HandoverPayment) => {
    if (lines.length === 0) return
    const status = step?.status ?? draft.status
    const paymentStatus = payment ?? draft.paymentStatus
    if (needsHandoverPayment(status, paymentStatus)) {
      setPendingHandover({ step })
      return
    }
    updateOrder.mutate(
      { id: order.id, input: draftToOrderInput({ note: draft.note, status, paymentStatus }, customer.id, lines) },
      { onSuccess: (saved) => onSaved(saved, step) },
    )
  }

  const answerHandover = (payment: HandoverPayment) => {
    setPendingHandover(null)
    submit(pendingHandover?.step, payment)
  }

  return {
    draft,
    readOnly,
    allCustomers,
    customer,
    lines,
    nextStep,
    submit,
    updateOrder,
    isHandoverPaymentOpen: pendingHandover !== null,
    answerHandover,
    cancelHandover: () => setPendingHandover(null),
  }
}
