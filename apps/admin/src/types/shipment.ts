/**
 * - `new`         — нэг ч захиалга хүлээлцээгүй
 * - `in-progress` — зарим захиалга хүлээлцсэн
 * - `delivered`   — бүх захиалга хүлээлцсэн (засах боломжгүй)
 */
export type ShipmentStatus = 'new' | 'in-progress' | 'delivered'

/** Ачилтын жагсаалт руу буцахдаа дамжуулах router state */
export interface ShipmentsLocationState {
  /** Scroll хийж очоод тодруулах ачилтын id */
  highlightId: string
}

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
  /** Ачилтад орсон захиалгуудын id */
  orderIds: string[]
}

/** `all` эсвэл захын нэр */
export type ShipmentMarketFilter = string

export type ShipmentStatusFilter = 'all' | ShipmentStatus

export interface ShipmentFilterState {
  market: ShipmentMarketFilter
  status: ShipmentStatusFilter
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

/** Ачилт засах: зах түгжээтэй, зөвхөн захиалгууд солигдоно. */
export type ShipmentUpdateInput = Pick<ShipmentInput, 'orderIds'>

/** Захиалгын дэлгэрэнгүйд харуулах барааны мөр (ангилал каталогоос) */
export interface ShipmentOrderItemRow {
  productId: string
  name: string
  category: string
  boxes: number
  amount: number
}
