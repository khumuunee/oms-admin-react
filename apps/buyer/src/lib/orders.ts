import type { EditableOrder, MyOrder } from '@/types/order'

/** Админ баталгаажуулах эсвэл төлбөрийг авах хүртэл л засаж болно. Сервер мөн шалгана. */
export function isEditable(order: MyOrder): order is EditableOrder {
  return order.status === 'new' && (order.paymentStatus === 'direct' || order.paymentStatus === 'credit')
}
