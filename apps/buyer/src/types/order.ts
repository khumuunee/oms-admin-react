import type { Order, OrderItemInput, OrderPaymentChoice } from '@oms/shared/types/order'

/** Нэвтэрсэн харилцагчийн өөрийнх нь захиалга */
export type MyOrder = Omit<Order, 'customer'>

/** Худалдан авагчийн сонгож болох нөхцөл. «Төлбөр төлөгдсөн»-ийг зөвхөн админ тавина. */
export type BuyerPaymentChoice = Exclude<OrderPaymentChoice, 'paid'>

/**
 * Захиалга илгээх өгөгдөл. Харилцагч, төлөв, үнийг ЗОРИУД агуулаагүй:
 * сервер token болон каталогоос тогтооно.
 */
export interface CreateOrderInput {
  paymentStatus: BuyerPaymentChoice
  note?: string
  items: OrderItemInput[]
}
