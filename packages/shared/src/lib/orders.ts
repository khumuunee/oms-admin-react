import type { Option } from '../types/common'
import type {
  OrderFilterState,
  OrderItem,
  OrderItemInput,
  OrderLine,
  OrderPaymentStatus,
  OrderStatus,
  OrderStatusFilter,
} from '../types/order'
import type { Product } from '../types/product'

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'Шинэ',
  confirmed: 'Баталгаажсан',
  'handed-over': 'Хүлээлцсэн',
}

/** Захиалга үүсгэхэд сонгох төлвүүд */
export const ORDER_STATUS_CHOICES: Option<OrderStatus>[] = [
  { value: 'new', label: ORDER_STATUS_LABELS.new },
  { value: 'confirmed', label: ORDER_STATUS_LABELS.confirmed },
  { value: 'handed-over', label: ORDER_STATUS_LABELS['handed-over'] },
]

export const ORDER_STATUS_OPTIONS: Option<OrderStatusFilter>[] = [
  { value: 'all', label: 'Бүгд' },
  ...ORDER_STATUS_CHOICES,
]

export const ORDER_PAYMENT_LABELS: Record<OrderPaymentStatus, string> = {
  direct: 'Шууд төлөх',
  paid: 'Төлбөр төлөгдсөн',
  credit: 'Зээлээр авсан',
  'credit-closed': 'Зээл хаагдсан',
}

export const MIN_ITEM_QUANTITY = 1
export const MAX_ITEM_QUANTITY = 999

export const clampQuantity = (quantity: number) =>
  Math.min(MAX_ITEM_QUANTITY, Math.max(MIN_ITEM_QUANTITY, quantity))

export const INITIAL_ORDER_FILTERS: OrderFilterState = { search: '', status: 'all' }

export function calcOrderTotal(items: Pick<OrderItem, 'boxPrice' | 'quantity'>[]): number {
  return items.reduce((sum, { boxPrice, quantity }) => sum + boxPrice * quantity, 0)
}

export function countOrderBoxes(items: Pick<OrderItem, 'quantity'>[]): number {
  return items.reduce((sum, { quantity }) => sum + quantity, 0)
}

/**
 * "Бараа нэмэх" цонхны сонголтыг захиалгын мөрүүдэд тусгана: тоо нь солигдож, сонголтоос хасагдсан нь арилж,
 * шинэ нь төгсгөлд нэмэгдэнэ. Цонхонд харагддаггүй (`selectableIds`-д байхгүй, ж: дууссан) барааны мөр хэвээр үлдэнэ.
 */
export function applyItemSelection(
  items: OrderItemInput[],
  selected: OrderItemInput[],
  selectableIds: string[],
): OrderItemInput[] {
  const chosen = selected
    .filter((s) => selectableIds.includes(s.productId))
    .map((s) => ({ ...s, quantity: clampQuantity(s.quantity) }))
  const kept = items.flatMap((item) => {
    if (!selectableIds.includes(item.productId)) return [item]
    return chosen.filter((c) => c.productId === item.productId)
  })
  return [...kept, ...chosen.filter((c) => !items.some((i) => i.productId === c.productId))]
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

/** "Бараа нэмэх" цонх: admin, buyer-ийн захиалгын формд ижил. */
export const ADD_ORDER_ITEM_TEXT = {
  title: 'Бараа нэмэх',
  closeLabel: 'Хаах',
  searchPlaceholder: 'Барааны нэрээр хайх...',
  categoryLabel: 'Барааны ангилал',
  addLabel: 'Нэмэх',
  /** Захиалгад бараа орсон үед: тоо засах, хасах ч багтана */
  updateLabel: 'Шинэчлэх',
  countUnit: 'бараа',
  quantityLabel: 'хайрцагны тоо',
  decreaseLabel: 'тоо бууруулах',
  increaseLabel: 'тоо нэмэгдүүлэх',
  boxUnit: 'хайрцаг',
  empty: 'Тохирох бараа олдсонгүй.',
} as const
