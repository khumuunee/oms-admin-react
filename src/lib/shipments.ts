import { SHIPMENT_FILTER_TEXT, SHIPMENT_FORM_TEXT } from '@/lib/shipmentMessages'
import type { Option } from '@/types/common'
import type {
  Shipment,
  ShipmentFilterState,
  ShipmentMarketFilter,
  ShipmentOrder,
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

export function calcOrderTotals({ items }: Pick<ShipmentOrder, 'items'>): Omit<ShipmentTotals, 'orderCount'> {
  return {
    productTypeCount: new Set(items.map((i) => i.productId)).size,
    boxCount: items.reduce((sum, i) => sum + i.boxes, 0),
    totalAmount: items.reduce((sum, i) => sum + i.amount, 0),
  }
}

/** Сонгосон захиалгуудын нийлбэр. Барааны төрлийг давхардалгүй тоолно. */
export function calcShipmentTotals(orders: Pick<ShipmentOrder, 'items'>[]): ShipmentTotals {
  return { orderCount: orders.length, ...calcOrderTotals({ items: orders.flatMap((o) => o.items) }) }
}

/** Сонгосон захиалгуудын барааг нэрээр нь нэгтгэнэ ("Бараагаар" харагдац). */
export function aggregateShipmentProducts(orders: ShipmentOrder[]): ShipmentProductTotal[] {
  const map = new Map<string, ShipmentProductTotal>()
  for (const { stall, items } of orders) {
    for (const { productId, name, category, boxes, amount } of items) {
      const row = map.get(productId) ?? { productId, name, category, boxes: 0, amount: 0, stalls: [] }
      row.boxes += boxes
      row.amount += amount
      if (!row.stalls.includes(stall)) row.stalls.push(stall)
      map.set(productId, row)
    }
  }
  return [...map.values()]
}

/** Лангуу, дугаар, холбогдох хүн, утсаар хайна. */
export function filterShipmentOrders(orders: ShipmentOrder[], search: string): ShipmentOrder[] {
  const query = search.trim().toLowerCase()
  if (!query) return orders
  return orders.filter((o) =>
    [o.stall, o.code, o.contactName, o.phone].some((field) => field.toLowerCase().includes(query)),
  )
}

export const SHIPMENT_VIEW_OPTIONS: Option<ShipmentView>[] = [
  { value: 'orders', label: SHIPMENT_FORM_TEXT.viewOrders },
  { value: 'products', label: SHIPMENT_FORM_TEXT.viewProducts },
]
