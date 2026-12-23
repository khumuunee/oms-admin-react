import { monthBefore, toDateKey } from '@oms/shared/lib/format'
import { ORDER_STATUS_CHOICES } from '@oms/shared/lib/orders'
import { formatPhone, toLocalPhone } from '@oms/shared/lib/phone'
import type { Option } from '@oms/shared/types/common'
import type { Customer } from '@oms/shared/types/customer'
import type { Order, OrderStatusFilter } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { getCustomerLabel } from '@/lib/customers'
import { ORDER_REPORT_FILTER_TEXT as T } from '@/lib/reportMessages'
import { ALL_MARKETS } from '@/lib/shipments'
import type { OrderReportFilterState } from '@/types/report'

export const orderReportPath = '/orders/report'

export const ALL_CUSTOMERS = 'all'
export const ALL_PRODUCTS = 'all'

export const REPORT_STATUS_OPTIONS: Option<OrderStatusFilter>[] = [
  { value: 'all', label: T.allStatuses },
  ...ORDER_STATUS_CHOICES,
]

/** Анхны шүүлтүүр: сүүлийн нэг сар, бусад нь бүгд. */
export function createOrderReportFilters(): OrderReportFilterState {
  const today = toDateKey(new Date().toISOString())
  return {
    dateFrom: monthBefore(today),
    dateTo: today,
    market: ALL_MARKETS,
    status: 'all',
    customerId: ALL_CUSTOMERS,
    productId: ALL_PRODUCTS,
  }
}

/** Мөр дундуур тасрахгүй зураастай (U+2011) дугаар */
const toUnbrokenPhone = (phone: string) => formatPhone(toLocalPhone(phone)).replace('-', '\u2011')

/** "320А · Б. Батболд · 9911-4820". Бүх зах сонгосон үед лангууны өмнө захын нэр орно. */
export function toCustomerOptions(customers: Customer[], market: string): Option<string>[] {
  const allMarkets = market === ALL_MARKETS
  return [
    { value: ALL_CUSTOMERS, label: T.allCustomers },
    ...customers
      .filter((c) => allMarkets || c.market === market)
      .map((c) => ({
        value: c.id,
        label: [allMarkets ? getCustomerLabel(c) : c.stall, c.contactName, toUnbrokenPhone(c.phone)].join(' · '),
      })),
  ]
}

export function toProductOptions(products: Product[]): Option<string>[] {
  return [{ value: ALL_PRODUCTS, label: T.allProducts }, ...products.map((p) => ({ value: p.id, label: p.name }))]
}

/** Огнооны алдааны текст. Зөв бол `undefined`. */
export function validateReportDates({ dateFrom, dateTo }: OrderReportFilterState): string | undefined {
  if (!dateFrom || !dateTo) return T.dateRequired
  if (dateFrom > dateTo) return T.dateOrder
}

/** Тохирох захиалгууд. Бараа сонгосон бол захиалга бүрд зөвхөн тэр барааны мөр үлдэнэ. */
export function filterReportOrders(orders: Order[], filters: OrderReportFilterState): Order[] {
  const { dateFrom, dateTo, market, status, customerId, productId } = filters
  const matched = orders.filter(({ createdAt, customer, status: orderStatus }) => {
    const date = toDateKey(createdAt)
    return (
      date >= dateFrom &&
      date <= dateTo &&
      (market === ALL_MARKETS || customer.market === market) &&
      (status === 'all' || orderStatus === status) &&
      (customerId === ALL_CUSTOMERS || customer.id === customerId)
    )
  })
  if (productId === ALL_PRODUCTS) return matched
  return matched
    .map((o) => ({ ...o, items: o.items.filter((i) => i.productId === productId) }))
    .filter((o) => o.items.length > 0)
}
