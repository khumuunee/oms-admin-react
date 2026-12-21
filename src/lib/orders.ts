import { getCustomerLabel } from '@/lib/customers'
import { formatDateTime, toDigits } from '@/lib/format'
import type { Option } from '@/types/common'
import type {
  Order,
  OrderFilterState,
  OrderItem,
  OrderPaymentChoice,
  OrderPaymentStatus,
  OrderStatus,
  OrderStatusFilter,
} from '@/types/order'

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'Шинэ',
  confirmed: 'Баталгаажсан',
  'handed-over': 'Хүлээлцсэн',
}

/** Захиалга үүсгэхэд сонгох төлвүүд */
export const ORDER_STATUS_CHOICES: Option<OrderStatus>[] = [
  { value: 'new', label: ORDER_STATUS_LABELS.new },
  { value: 'confirmed', label: ORDER_STATUS_LABELS.confirmed },
  { value: 'handed-over', label: ORDER_STATUS_LABELS['handed-over'] },
]

export const ORDER_STATUS_OPTIONS: Option<OrderStatusFilter>[] = [
  { value: 'all', label: 'Бүгд' },
  ...ORDER_STATUS_CHOICES,
]

export const ORDER_PAYMENT_LABELS: Record<OrderPaymentStatus, string> = {
  direct: 'Шууд төлөх',
  paid: 'Төлбөр төлөгдсөн',
  credit: 'Зээлээр авсан',
  'credit-closed': 'Зээл хаагдсан',
}

/** Захиалгын формд сонгох төлбөрийн нөхцөл */
export const ORDER_PAYMENT_CHOICES: Option<OrderPaymentChoice>[] = [
  { value: 'direct', label: ORDER_PAYMENT_LABELS.direct },
  { value: 'paid', label: ORDER_PAYMENT_LABELS.paid },
  { value: 'credit', label: 'Зээлээр авах' },
]

/** «Шууд төлөх» захиалгыг хүлээлцэхийн өмнө мөнгөө авсан эсэхийг асууна. */
export const needsHandoverPayment = (status: OrderStatus, paymentStatus: OrderPaymentStatus) =>
  status === 'handed-over' && paymentStatus === 'direct'

export const MIN_ITEM_QUANTITY = 1
export const MAX_ITEM_QUANTITY = 999

export const clampQuantity = (quantity: number) =>
  Math.min(MAX_ITEM_QUANTITY, Math.max(MIN_ITEM_QUANTITY, quantity))

export const INITIAL_ORDER_FILTERS: OrderFilterState = { search: '', status: 'all' }

export function calcOrderTotal(items: Pick<OrderItem, 'boxPrice' | 'quantity'>[]): number {
  return items.reduce((sum, { boxPrice, quantity }) => sum + boxPrice * quantity, 0)
}

export function countOrderBoxes(items: Pick<OrderItem, 'quantity'>[]): number {
  return items.reduce((sum, { quantity }) => sum + quantity, 0)
}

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
  const isPhoneLike = /^\+?[\d\s-]+$/.test(query)
  return text.includes(query) || (isPhoneLike && toDigits(customer.phone).includes(toDigits(query)))
}

export function filterOrders(orders: Order[], { search, status }: OrderFilterState): Order[] {
  const query = search.trim().toLowerCase()
  return orders.filter((o) => (status === 'all' || o.status === status) && matchesSearch(o, query))
}
