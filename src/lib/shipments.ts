import { SHIPMENT_FILTER_TEXT } from '@/lib/shipmentMessages'
import type { Option } from '@/types/common'
import type { Shipment, ShipmentFilterState, ShipmentMarketFilter } from '@/types/shipment'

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
