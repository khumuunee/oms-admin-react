import type { Order } from '@/types/order'
import type { Shipment, ShipmentInput } from '@/types/shipment'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
import {
  mockCreateShipment,
  mockFetchShipmentMarkets,
  mockFetchShipments,
  mockFetchShippableOrders,
} from '@/services/mock/shipments.mock'

export function getShipments(): Promise<Shipment[]> {
  return mockFetchShipments() // → GET /shipments
}

export function getShipmentMarkets(): Promise<string[]> {
  return mockFetchShipmentMarkets() // → GET /shipments/markets
}

export function getShippableOrders(market: string): Promise<Order[]> {
  return mockFetchShippableOrders(market) // → GET /shipments/shippable-orders?market=
}

export function createShipment(input: ShipmentInput): Promise<Shipment> {
  return mockCreateShipment(input) // → POST /shipments
}
