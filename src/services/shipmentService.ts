import type { Order } from '@/types/order'
import type { Shipment, ShipmentInput, ShipmentUpdateInput } from '@/types/shipment'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
import {
  mockCreateShipment,
  mockFetchShipment,
  mockFetchShipmentMarkets,
  mockFetchShipments,
  mockFetchShippableOrders,
  mockUpdateShipment,
} from '@/services/mock/shipments.mock'

export function getShipments(): Promise<Shipment[]> {
  return mockFetchShipments() // → GET /shipments
}

export function getShipment(id: string): Promise<Shipment> {
  return mockFetchShipment(id) // → GET /shipments/:id
}

export function getShipmentMarkets(): Promise<string[]> {
  return mockFetchShipmentMarkets() // → GET /shipments/markets
}

/** `shipmentId` өгвөл тухайн ачилтад орсон захиалгууд ч багтана. */
export function getShippableOrders(market: string, shipmentId?: string): Promise<Order[]> {
  return mockFetchShippableOrders(market, shipmentId) // → GET /shipments/shippable-orders?market=&shipmentId=
}

export function createShipment(input: ShipmentInput): Promise<Shipment> {
  return mockCreateShipment(input) // → POST /shipments
}

export function updateShipment(id: string, input: ShipmentUpdateInput): Promise<Shipment> {
  return mockUpdateShipment(id, input) // → PUT /shipments/:id
}
