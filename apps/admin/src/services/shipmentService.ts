import type { Order } from '@oms/shared/types/order'
import {
  mockCreateShipment,
  mockFetchShipment,
  mockFetchShipmentMarkets,
  mockFetchShipments,
  mockFetchShipmentOrders,
  mockFetchShippableOrders,
  mockHandOverShipmentOrder,
  mockUpdateShipment,
} from '@/services/mock/shipments.mock'
import type { HandoverPayment } from '@/types/order'
import type { Shipment, ShipmentInput, ShipmentUpdateInput } from '@/types/shipment'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.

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

export function getShipmentOrders(id: string): Promise<Order[]> {
  return mockFetchShipmentOrders(id) // → GET /shipments/:id/orders
}

export function handOverShipmentOrder(
  shipmentId: string,
  orderId: string,
  payment?: HandoverPayment,
): Promise<Order> {
  return mockHandOverShipmentOrder(shipmentId, orderId, payment) // → POST /shipments/:id/orders/:orderId/hand-over { paymentStatus? }
}
