import type { Shipment } from '@/types/shipment'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
import { mockFetchShipments } from '@/services/mock/shipments.mock'

export function getShipments(): Promise<Shipment[]> {
  return mockFetchShipments() // → GET /shipments
}
