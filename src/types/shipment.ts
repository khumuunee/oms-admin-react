export type ShipmentStatus = 'new' | 'delivered'

export interface Shipment {
  id: string
  /** Харагдах дугаар, ж: "АЧ-2409" */
  code: string
  /** Захын нэр, ж: "Хархорин" */
  market: string
  /** ISO 8601 */
  createdAt: string
  orderCount: number
  /** Барааны төрлийн тоо */
  productTypeCount: number
  boxCount: number
  /** Нийт дүн (₮) */
  totalAmount: number
  status: ShipmentStatus
}

/** `all` эсвэл захын нэр */
export type ShipmentMarketFilter = string

export interface ShipmentFilterState {
  market: ShipmentMarketFilter
}
