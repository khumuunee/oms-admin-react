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

/** Ачилтанд оруулж болох захиалгын нэг бараа */
export interface ShipmentOrderItem {
  productId: string
  name: string
  category: string
  /** Хайрцагны тоо */
  boxes: number
  /** Дүн (₮) */
  amount: number
}

/** Ачилт үүсгэхэд сонгох захиалга */
export interface ShipmentOrder {
  id: string
  /** ж: "ЗХ-1042" */
  code: string
  market: string
  /** ж: "А-12" */
  stall: string
  contactName: string
  /** ж: "9911-4520" */
  phone: string
  items: ShipmentOrderItem[]
}

/** Захиалга / ачилтын нийлбэр үзүүлэлт */
export interface ShipmentTotals {
  orderCount: number
  productTypeCount: number
  boxCount: number
  totalAmount: number
}

/** "Бараагаар" харагдацын нэг мөр: сонгосон захиалгуудын бараа нэгтгэсэн дүн */
export interface ShipmentProductTotal {
  productId: string
  name: string
  category: string
  boxes: number
  amount: number
  stalls: string[]
}

export type ShipmentView = 'orders' | 'products'

export interface ShipmentInput {
  market: string
  orderIds: string[]
}
