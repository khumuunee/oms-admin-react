import type { Customer } from './customer'

export type OrderStatus = 'new' | 'confirmed' | 'handed-over'

/**
 * - `direct`        — шууд төлнө, мөнгийг хараахан аваагүй
 * - `paid`          — төлбөрийг авсан
 * - `credit`        — зээлээр авсан, төлөгдөөгүй
 * - `credit-closed` — зээлийн төлбөрийн хүсэлт батлагдсан (зөвхөн «Тооцоо» хэсгээс тавигдана)
 */
export type OrderPaymentStatus = 'direct' | 'paid' | 'credit' | 'credit-closed'

/** Формоос сонгож болох төлбөрийн нөхцөл */
export type OrderPaymentChoice = Exclude<OrderPaymentStatus, 'credit-closed'>

export interface OrderItem {
  productId: string
  name: string
  /** Захиалах үеийн нэг хайрцагны үнэ (₮) */
  boxPrice: number
  /** Хайрцагны тоо */
  quantity: number
}

export interface Order {
  id: string
  /** Харагдах дугаар, ж: "Z-2048" */
  code: string
  /** ISO 8601 */
  createdAt: string
  status: OrderStatus
  paymentStatus: OrderPaymentStatus
  customer: Customer
  items: OrderItem[]
  /** Хүргэлтийн тэмдэглэл */
  note?: string
}

/** Жагсаалт руу буцахдаа дамжуулах router state */
export interface OrdersLocationState {
  /** Scroll хийж очоод тодруулах захиалгын id */
  highlightId: string
}

export type OrderStatusFilter = 'all' | OrderStatus

export interface OrderFilterState {
  search: string
  status: OrderStatusFilter
}

export type OrderItemInput = Pick<OrderItem, 'productId' | 'quantity'>

/** Формд харуулах мөр: сонгосон бараа + хайрцагны тоо */
export interface OrderLine extends OrderItem {
  /** Бараа каталогоос устсан бол байхгүй */
  unitsPerBox?: number
  imageUrl: string
}
