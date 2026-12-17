import type { Customer } from '@/types/customer'
import type { Product } from '@/types/product'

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

export type OrderStatusFilter = 'all' | OrderStatus

export interface OrderFilterState {
  search: string
  status: OrderStatusFilter
}

export type OrderItemInput = Pick<OrderItem, 'productId' | 'quantity'>

/** Формд харуулах мөр: сонгосон бараа + хайрцагны тоо */
export interface OrderLine {
  product: Product
  quantity: number
}

/** Захиалга үүсгэх үед API руу илгээх өгөгдөл. */
export interface OrderInput {
  customerId: string
  status: OrderStatus
  note?: string
  items: OrderItemInput[]
}
