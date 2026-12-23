import type { OrderItemInput, OrderPaymentStatus, OrderStatus } from '@oms/shared/types/order'

/** «Шууд төлөх» захиалгыг хүлээлцэх үед өгөх хариулт */
export type HandoverPayment = Extract<OrderPaymentStatus, 'paid' | 'credit'>

/** Захиалгыг дараагийн төлөвт шилжүүлэх үйлдэл */
export interface OrderNextStep {
  status: OrderStatus
  label: string
  /** Амжилттай болоход гарах toast */
  success: string
}

/** Захиалга үүсгэх / засах формын төлөв */
export interface OrderDraftValues {
  customerId: string
  status: OrderStatus
  paymentStatus: OrderPaymentStatus
  note: string
  items: OrderItemInput[]
}

/** Захиалга үүсгэх / засах үед API руу илгээх өгөгдөл. */
export interface OrderInput {
  customerId: string
  status: OrderStatus
  paymentStatus: OrderPaymentStatus
  note?: string
  items: OrderItemInput[]
}
