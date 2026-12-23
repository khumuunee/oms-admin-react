import { ORDER_CARD_TEXT } from '@/lib/orderMessages'
import type {
  Order,
  OrderDraftValues,
  OrderInput,
  OrderItem,
  OrderItemInput,
  OrderLine,
  OrderNextStep,
  OrderStatus,
} from '@/types/order'
import type { Product } from '@/types/product'

export const EMPTY_ORDER_DRAFT: OrderDraftValues = { customerId: '', status: 'new', paymentStatus: 'direct', note: '', items: [] }

/** Засах хуудасны доод товчоор хийх дараагийн алхам. Хүлээлцсэн захиалгад байхгүй. */
export const ORDER_NEXT_STEPS: Partial<Record<OrderStatus, OrderNextStep>> = {
  new: { status: 'confirmed', label: ORDER_CARD_TEXT.confirm, success: 'Захиалга амжилттай баталгаажлаа' },
  confirmed: { status: 'handed-over', label: ORDER_CARD_TEXT.handOver, success: 'Захиалга амжилттай хүлээлцлээ' },
}

export function orderToDraftValues({ customer, status, paymentStatus, note = '', items }: Order): OrderDraftValues {
  return {
    customerId: customer.id,
    status,
    paymentStatus,
    note,
    items: items.map(({ productId, quantity }) => ({ productId, quantity })),
  }
}

/**
 * Сонгосон бараануудыг харуулах мөр болгоно. Захиалгад анхнаасаа байсан барааны нэр, үнэ нь
 * захиалах үеийнхээрээ үлдэнэ (каталогийн үнэ өөрчлөгдсөн ч).
 */
export function toOrderLines(
  items: OrderItemInput[],
  products: Product[],
  originalItems: OrderItem[] = [],
): OrderLine[] {
  return items.flatMap(({ productId, quantity }): OrderLine[] => {
    const product = products.find((p) => p.id === productId)
    const source = originalItems.find((i) => i.productId === productId) ?? product
    if (!source) return []
    return [
      {
        productId,
        name: source.name,
        boxPrice: source.boxPrice,
        quantity,
        unitsPerBox: product?.unitsPerBox,
        imageUrl: product?.imageUrl ?? '',
      },
    ]
  })
}

export function draftToOrderInput(
  { status, paymentStatus, note }: Pick<OrderDraftValues, 'status' | 'paymentStatus' | 'note'>,
  customerId: string,
  lines: OrderLine[],
): OrderInput {
  return {
    customerId,
    status,
    paymentStatus,
    note: note.trim() || undefined,
    items: lines.map(({ productId, quantity }) => ({ productId, quantity })),
  }
}
