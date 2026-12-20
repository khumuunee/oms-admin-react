import { SHIPMENT_FILTER_TEXT, SHIPMENT_FORM_TEXT } from '@/lib/shipmentMessages'
import { calcOrderTotal, countOrderBoxes } from '@/lib/orders'
import type { Option } from '@/types/common'
import type { Order, OrderItem } from '@/types/order'
import type { Product } from '@/types/product'
import type {
  Shipment,
  ShipmentFilterState,
  ShipmentMarketFilter,
  ShipmentOrderItemRow,
  ShipmentProductTotal,
  ShipmentTotals,
  ShipmentView,
} from '@/types/shipment'

export const ALL_MARKETS = 'all'

export const INITIAL_SHIPMENT_FILTERS: ShipmentFilterState = { market: ALL_MARKETS }

/** Ачилтуудын захын нэрээс давхардалгүй сонголт үүсгэнэ ("Бүх зах" эхэндээ). */
export function toMarketOptions(shipments: Shipment[]): Option<ShipmentMarketFilter>[] {
  const markets = [...new Set(shipments.map((s) => s.market))]
  return [{ value: ALL_MARKETS, label: SHIPMENT_FILTER_TEXT.allMarkets }, ...markets.map((m) => ({ value: m, label: m }))]
}

export function filterShipments(shipments: Shipment[], { market }: ShipmentFilterState): Shipment[] {
  return market === ALL_MARKETS ? shipments : shipments.filter((s) => s.market === market)
}

export const shipmentCreatePath = '/shipments/new'
export const shipmentDetailPath = (id: string) => `/shipments/${id}`
export const shipmentDeliveryPath = (id: string) => `/shipments/${id}/orders`

export const shipmentListPath = '/shipments'

const countProductTypes = (items: Pick<OrderItem, 'productId'>[]) => new Set(items.map((i) => i.productId)).size

/** Сонгосон захиалгуудын нийлбэр. Барааны төрлийг давхардалгүй тоолно. */
export function calcShipmentTotals(orders: Pick<Order, 'items'>[]): ShipmentTotals {
  const items = orders.flatMap((o) => o.items)
  return {
    orderCount: orders.length,
    productTypeCount: countProductTypes(items),
    boxCount: countOrderBoxes(items),
    totalAmount: calcOrderTotal(items),
  }
}

/** Сонгосон захиалгуудын барааг нэгтгэнэ ("Бараагаар" харагдац). Ангиллыг каталогоос авна. */
export function aggregateShipmentProducts(orders: Order[], products: Product[]): ShipmentProductTotal[] {
  const map = new Map<string, ShipmentProductTotal>()
  for (const { customer, items } of orders) {
    for (const { productId, name, boxPrice, quantity } of items) {
      const category = products.find((p) => p.id === productId)?.category ?? ''
      const row = map.get(productId) ?? { productId, name, category, boxes: 0, amount: 0, stalls: [] }
      row.boxes += quantity
      row.amount += boxPrice * quantity
      if (!row.stalls.includes(customer.stall)) row.stalls.push(customer.stall)
      map.set(productId, row)
    }
  }
  return [...map.values()]
}

/** Лангуу, дугаар, холбогдох хүн, утсаар хайна. */
export function filterShipmentOrders(orders: Order[], search: string): Order[] {
  const query = search.trim().toLowerCase()
  if (!query) return orders
  return orders.filter(({ code, customer }) =>
    [customer.stall, code, customer.contactName, customer.phone].some((field) => field.toLowerCase().includes(query)),
  )
}

export const SHIPMENT_VIEW_OPTIONS: Option<ShipmentView>[] = [
  { value: 'orders', label: SHIPMENT_FORM_TEXT.viewOrders },
  { value: 'products', label: SHIPMENT_FORM_TEXT.viewProducts },
]

/** Хүлээлцсэн (хүргэгдсэн) захиалгын тоо */
export const countDeliveredOrders = (orders: Pick<Order, 'status'>[]) =>
  orders.filter((o) => o.status === 'handed-over').length

/** Захиалгын бараануудыг ангилалтай нь мөр болгоно. */
export function toOrderItemRows(items: OrderItem[], products: Product[]): ShipmentOrderItemRow[] {
  return items.map(({ productId, name, boxPrice, quantity }) => ({
    productId,
    name,
    category: products.find((p) => p.id === productId)?.category ?? '',
    boxes: quantity,
    amount: boxPrice * quantity,
  }))
}
