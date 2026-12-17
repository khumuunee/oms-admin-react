import type { Customer } from '@/types/customer'

export type OrderStatus = 'new' | 'confirmed' | 'handed-over'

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
  customer: Customer
  items: OrderItem[]
  /** Хүргэлтийн тэмдэглэл */
  note?: string
}

/** Захиалгыг дараагийн төлөвт шилжүүлэх үйлдэл */
export interface OrderNextStep {
  status: OrderStatus
  label: string
  /** Амжилттай болоход гарах toast */
  success: string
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

/** Захиалга үүсгэх / засах формын төлөв */
export interface OrderDraftValues {
  customerId: string
  status: OrderStatus
  note: string
  items: OrderItemInput[]
}

/** Захиалга үүсгэх / засах үед API руу илгээх өгөгдөл. */
export interface OrderInput {
  customerId: string
  status: OrderStatus
  note?: string
  items: OrderItemInput[]
}
