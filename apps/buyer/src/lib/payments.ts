import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { PaymentOrder } from '@oms/shared/types/payment'
import type { MyOrder } from '@/types/order'
import type { MyPayment } from '@/types/payment'

/** Төлөх ёстой зээл: барааг хүлээлцсэн, төлбөр нь батлагдаагүй */
const isOutstanding = (order: MyOrder) => order.status === 'handed-over' && order.paymentStatus === 'credit'

const toPaymentOrder = ({ id, code, createdAt, items }: MyOrder): PaymentOrder => ({
  orderId: id,
  code,
  createdAt,
  boxCount: countOrderBoxes(items),
  productTypeCount: items.length,
  amount: calcOrderTotal(items),
})

export const sumPaymentOrders = (orders: PaymentOrder[]) => orders.reduce((sum, { amount }) => sum + amount, 0)

/** Хүсэлт илгээж болох захиалгууд. Хянагдаж буй хүсэлтэд орсон нь багтахгүй. Сервер мөн шалгана. */
export function getPayableOrders(orders: MyOrder[], payments: MyPayment[]): PaymentOrder[] {
  const pendingIds = new Set(payments.filter((p) => p.status === 'new').flatMap((p) => p.orders.map((o) => o.orderId)))
  return orders.filter((o) => isOutstanding(o) && !pendingIds.has(o.id)).map(toPaymentOrder)
}

export interface CreditSummary {
  /** Нийт үлдэгдэл; хянагдаж буй дүн орсон */
  balance: number
  orderCount: number
  pendingAmount: number
  payableOrders: PaymentOrder[]
}

export function getCreditSummary(orders: MyOrder[], payments: MyPayment[]): CreditSummary {
  const outstanding = orders.filter(isOutstanding).map(toPaymentOrder)
  const payableOrders = getPayableOrders(orders, payments)
  const balance = sumPaymentOrders(outstanding)
  return {
    balance,
    orderCount: outstanding.length,
    pendingAmount: balance - sumPaymentOrders(payableOrders),
    payableOrders,
  }
}
