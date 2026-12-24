/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед энэ файлыг бүхэлд нь устгана.
 * Admin-ы mock-той холбоогүй: энд илгээсэн захиалга admin-д харагдахгүй, refresh хийхэд арилна.
 *  - `?mock=empty`      — захиалгагүй
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — захиалга илгээх, засах API алдаа буцаана
 */
import type { OrderItem, OrderItemInput } from '@oms/shared/types/order'
import { mockRequireUserId } from '@/services/mock/auth.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import { mockFetchProducts } from '@/services/mock/products.mock'
import { isEditable } from '@/lib/orders'
import type { MyOrder, OrderInput } from '@/types/order'

interface OrderRecord {
  userId: string
  order: MyOrder
}

const aaruul = { productId: 'p-001', name: 'Хатаасан ааруул 500гр', boxPrice: 180_000 }
const rashaan = { productId: 'p-002', name: 'Сэлэнгэ рашаан 1.5л', boxPrice: 24_000 }
const chocolate = { productId: 'p-003', name: 'Алтан говь шоколад 200гр', boxPrice: 144_000 }
const cleaner = { productId: 'p-004', name: 'Ариутгагч шингэн 5л', boxPrice: 68_000 }

const SEEDS: OrderRecord[] = [
  {
    userId: 'c-001',
    order: {
      id: 'o-2048',
      code: 'Z-2048',
      createdAt: '2026-12-15T09:42:00+08:00',
      status: 'new',
      paymentStatus: 'direct',
      items: [
        { ...aaruul, quantity: 3 },
        { ...rashaan, quantity: 5 },
      ],
      note: 'Агуулахын 2-р хаалгаар буулгана',
    },
  },
  {
    userId: 'c-004',
    order: {
      id: 'o-2045',
      code: 'Z-2045',
      createdAt: '2026-12-14T14:20:00+08:00',
      status: 'handed-over',
      paymentStatus: 'credit',
      items: [
        { ...rashaan, quantity: 10 },
        { ...cleaner, quantity: 5 },
      ],
    },
  },
  {
    userId: 'c-004',
    order: {
      id: 'o-2042',
      code: 'Z-2042',
      createdAt: '2026-12-11T10:10:00+08:00',
      status: 'handed-over',
      paymentStatus: 'credit',
      items: [{ ...chocolate, quantity: 5 }],
    },
  },
  {
    userId: 'c-004',
    order: {
      id: 'o-2036',
      code: 'Z-2036',
      createdAt: '2026-12-08T13:25:00+08:00',
      status: 'handed-over',
      paymentStatus: 'credit',
      items: [{ ...cleaner, quantity: 4 }],
    },
  },
  {
    userId: 'c-001',
    order: {
      id: 'o-2034',
      code: 'Z-2034',
      createdAt: '2026-12-06T10:05:00+08:00',
      status: 'handed-over',
      paymentStatus: 'credit',
      items: [{ ...aaruul, quantity: 2 }],
    },
  },
  {
    userId: 'c-001',
    order: {
      id: 'o-2031',
      code: 'Z-2031',
      createdAt: '2026-12-03T11:30:00+08:00',
      status: 'handed-over',
      paymentStatus: 'credit-closed',
      items: [{ ...rashaan, quantity: 12 }],
    },
  },
]

let db: OrderRecord[] = hasMockFlag('empty') ? [] : SEEDS
let nextNumber = 2049

/** Зөвхөн `payments.mock.ts`: тухайн харилцагчийн захиалгууд */
export const mockUserOrders = (userId: string): MyOrder[] =>
  db.filter((r) => r.userId === userId).map((r) => r.order)

const failIfLoadError = () => {
  if (hasMockFlag('load-error')) throw new Error('Mock: захиалга ачаалахад алдаа')
}

export async function mockFetchOrders(csrfToken: string): Promise<MyOrder[]> {
  await delay(200)
  failIfLoadError()
  const userId = mockRequireUserId(csrfToken)
  return mockUserOrders(userId)
}

export async function mockFetchOrder(csrfToken: string, id: string): Promise<MyOrder> {
  await delay(200)
  failIfLoadError()
  const userId = mockRequireUserId(csrfToken)
  const record = db.find((r) => r.userId === userId && r.order.id === id)
  if (!record) throw new Error(`Захиалга олдсонгүй: ${id}`)
  return record.order
}

/** Үнэ, нэрийг каталогоос авна. Захиалгад анхнаасаа байсан бараа дууссан ч хуучин үнээрээ үлдэнэ. */
async function toOrderItems(items: OrderItemInput[], originalItems: OrderItem[] = []): Promise<OrderItem[]> {
  if (items.length === 0) throw new Error('Захиалга хоосон байна')
  const products = await mockFetchProducts()
  return items.map(({ productId, quantity }) => {
    const original = originalItems.find((i) => i.productId === productId)
    if (original) return { ...original, quantity }
    const product = products.find((p) => p.id === productId)
    if (!product?.inStock) throw new Error(`Бараа захиалах боломжгүй: ${productId}`)
    return { productId, name: product.name, boxPrice: product.boxPrice, quantity }
  })
}

export async function mockCreateOrder(csrfToken: string, { paymentStatus, note, items }: OrderInput): Promise<MyOrder> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: захиалга илгээхэд алдаа')
  const userId = mockRequireUserId(csrfToken)
  const orderItems = await toOrderItems(items)

  const number = nextNumber++
  const order: MyOrder = {
    id: `o-${number}`,
    code: `Z-${number}`,
    createdAt: new Date().toISOString(),
    status: 'new',
    paymentStatus,
    items: orderItems,
    note,
  }
  db = [{ userId, order }, ...db]
  return order
}

export async function mockUpdateOrder(
  csrfToken: string,
  id: string,
  { paymentStatus, note, items }: OrderInput,
): Promise<MyOrder> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: захиалга засахад алдаа')
  const userId = mockRequireUserId(csrfToken)
  const record = db.find((r) => r.userId === userId && r.order.id === id)
  if (!record) throw new Error(`Захиалга олдсонгүй: ${id}`)
  if (!isEditable(record.order)) throw new Error(`Захиалгыг засах боломжгүй: ${id}`)

  const order: MyOrder = { ...record.order, paymentStatus, note, items: await toOrderItems(items, record.order.items) }
  db = db.map((r) => (r.order.id === id ? { userId, order } : r))
  return order
}
