import { formatDateTime } from '@oms/shared/lib/format'
import { ORDER_PAYMENT_LABELS } from '@oms/shared/lib/orders'
import type { Option } from '@oms/shared/types/common'
import type {
  Order,
  OrderFilterState,
  OrderPaymentChoice,
  OrderPaymentStatus,
  OrderStatus,
} from '@oms/shared/types/order'
import { getCustomerLabel, matchesPhone } from '@/lib/customers'

/** Захиалгын формд сонгох төлбөрийн нөхцөл */
export const ORDER_PAYMENT_CHOICES: Option<OrderPaymentChoice>[] = [
  { value: 'direct', label: ORDER_PAYMENT_LABELS.direct },
  { value: 'paid', label: ORDER_PAYMENT_LABELS.paid },
  { value: 'credit', label: 'Зээлээр авах' },
]

/** «Шууд төлөх» захиалгыг хүлээлцэхийн өмнө мөнгөө авсан эсэхийг асууна. */
export const needsHandoverPayment = (status: OrderStatus, paymentStatus: OrderPaymentStatus) =>
  status === 'handed-over' && paymentStatus === 'direct'

/** Дугаар, огноо, лангуу, нэр, утас (зураас/зайтай ч, үгүй ч), барааны нэрээр хайна. */
function matchesSearch({ code, createdAt, customer, items }: Order, query: string): boolean {
  if (!query) return true
  const text = [
    `#${code}`,
    formatDateTime(createdAt),
    getCustomerLabel(customer),
    customer.contactName,
    customer.phone,
    ...items.map((i) => i.name),
  ]
    .join('\n')
    .toLowerCase()
  return text.includes(query) || matchesPhone(customer.phone, query)
}

export function filterOrders(orders: Order[], { search, status }: OrderFilterState): Order[] {
  const query = search.trim().toLowerCase()
  return orders.filter((o) => (status === 'all' || o.status === status) && matchesSearch(o, query))
}
