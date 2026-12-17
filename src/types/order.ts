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
}

export type OrderStatusFilter = 'all' | OrderStatus

export interface OrderFilterState {
  search: string
  status: OrderStatusFilter
}

/** Захиалга үүсгэх үед API руу илгээх өгөгдөл. */
export interface OrderInput {
  customerId: string
  items: Pick<OrderItem, 'productId' | 'quantity'>[]
}
