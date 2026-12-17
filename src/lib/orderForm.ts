import type { Order, OrderDraftValues, OrderInput, OrderItem, OrderItemInput, OrderLine } from '@/types/order'
import type { Product } from '@/types/product'

export const EMPTY_ORDER_DRAFT: OrderDraftValues = { customerId: '', status: 'new', note: '', items: [] }

export function orderToDraftValues({ customer, status, note = '', items }: Order): OrderDraftValues {
  return {
    customerId: customer.id,
    status,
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
  { status, note }: Pick<OrderDraftValues, 'status' | 'note'>,
  customerId: string,
  lines: OrderLine[],
): OrderInput {
  return {
    customerId,
    status,
    note: note.trim() || undefined,
    items: lines.map(({ productId, quantity }) => ({ productId, quantity })),
  }
}
