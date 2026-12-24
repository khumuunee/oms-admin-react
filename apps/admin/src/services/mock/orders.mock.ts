/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед энэ файлыг бүхэлд нь устгана.
 * Зөвхөн `src/services/orderService.ts` эндээс импортлох ёстой.
 *
 * URL-ийн `?mock=` тугаар төлөв шалгах:
 *  - `?mock=empty`        — хоосон жагсаалт
 *  - `?mock=load-error`   — жагсаалт ачаалах API алдаа буцаана
 *  - `?mock=save-error`   — захиалга үүсгэх / засах API алдаа буцаана
 *  - `?mock=status-error` — төлөв өөрчлөх API алдаа буцаана
 */
import type { Order, OrderItem, OrderPaymentStatus, OrderStatus } from '@oms/shared/types/order'
import { needsHandoverPayment } from '@/lib/orders'
import { MOCK_CUSTOMERS } from '@/services/mock/customers.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import { mockFetchProducts } from '@/services/mock/products.mock'
import type { HandoverPayment, OrderInput } from '@/types/order'

const aaruul = { productId: 'p-001', name: 'Хатаасан ааруул 500гр', boxPrice: 180_000 }
const rashaan = { productId: 'p-002', name: 'Сэлэнгэ рашаан 1.5л', boxPrice: 24_000 }
const chocolate = { productId: 'p-003', name: 'Алтан говь шоколад 200гр', boxPrice: 144_000 }
const cleaner = { productId: 'p-004', name: 'Ариутгагч шингэн 5л', boxPrice: 68_000 }

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o-2048',
    code: 'Z-2048',
    createdAt: '2026-12-15T09:42:00+08:00',
    status: 'new',
    paymentStatus: 'direct',
    customer: MOCK_CUSTOMERS[0],
    items: [
      { ...aaruul, quantity: 3 },
      { ...rashaan, quantity: 5 },
    ],
  },
  {
    id: 'o-2047',
    code: 'Z-2047',
    createdAt: '2026-12-15T08:55:00+08:00',
    status: 'new',
    paymentStatus: 'credit',
    customer: MOCK_CUSTOMERS[1],
    items: [
      { ...cleaner, quantity: 6 },
      { ...chocolate, quantity: 4 },
    ],
  },
  {
    id: 'o-2046',
    code: 'Z-2046',
    createdAt: '2026-12-14T17:15:00+08:00',
    status: 'handed-over',
    paymentStatus: 'paid',
    customer: MOCK_CUSTOMERS[2],
    items: [{ ...aaruul, quantity: 4 }],
  },
  {
    id: 'o-2045',
    code: 'Z-2045',
    createdAt: '2026-12-14T14:20:00+08:00',
    status: 'handed-over',
    paymentStatus: 'credit',
    customer: MOCK_CUSTOMERS[3],
    items: [
      { ...rashaan, quantity: 10 },
      { ...cleaner, quantity: 5 },
    ],
  },
  {
    id: 'o-2044',
    code: 'Z-2044',
    createdAt: '2026-12-12T11:05:00+08:00',
    status: 'handed-over',
    paymentStatus: 'credit-closed',
    customer: MOCK_CUSTOMERS[4],
    items: [
      { ...chocolate, quantity: 2 },
      { ...rashaan, quantity: 10 },
    ],
  },
  {
    id: 'o-2043',
    code: 'Z-2043',
    createdAt: '2026-12-11T16:30:00+08:00',
    status: 'handed-over',
    paymentStatus: 'credit',
    customer: MOCK_CUSTOMERS[9],
    items: [
      { ...aaruul, quantity: 2 },
      { ...chocolate, quantity: 3 },
      { ...cleaner, quantity: 2 },
    ],
  },
  {
    id: 'o-2042',
    code: 'Z-2042',
    createdAt: '2026-12-11T10:10:00+08:00',
    status: 'handed-over',
    paymentStatus: 'credit',
    customer: MOCK_CUSTOMERS[3],
    items: [{ ...chocolate, quantity: 5 }],
  },
  {
    id: 'o-2041',
    code: 'Z-2041',
    createdAt: '2026-12-10T15:45:00+08:00',
    status: 'handed-over',
    paymentStatus: 'credit',
    customer: MOCK_CUSTOMERS[5],
    items: [
      { ...aaruul, quantity: 3 },
      { ...rashaan, quantity: 6 },
    ],
  },
  {
    id: 'o-2040',
    code: 'Z-2040',
    createdAt: '2026-12-10T09:20:00+08:00',
    status: 'confirmed',
    paymentStatus: 'direct',
    customer: MOCK_CUSTOMERS[6],
    items: [
      { ...cleaner, quantity: 4 },
      { ...rashaan, quantity: 8 },
    ],
  },
  {
    id: 'o-2039',
    code: 'Z-2039',
    createdAt: '2026-12-09T13:00:00+08:00',
    status: 'confirmed',
    paymentStatus: 'direct',
    customer: MOCK_CUSTOMERS[7],
    items: [
      { ...chocolate, quantity: 2 },
      { ...aaruul, quantity: 1 },
    ],
  },
  {
    id: 'o-2038',
    code: 'Z-2038',
    createdAt: '2026-12-09T10:30:00+08:00',
    status: 'confirmed',
    paymentStatus: 'credit',
    customer: MOCK_CUSTOMERS[3],
    items: [{ ...aaruul, quantity: 2 }],
  },
  {
    id: 'o-2037',
    code: 'Z-2037',
    createdAt: '2026-12-08T15:10:00+08:00',
    status: 'confirmed',
    paymentStatus: 'direct',
    customer: MOCK_CUSTOMERS[9],
    items: [{ ...rashaan, quantity: 6 }],
  },
]

// --- In-memory "сервер" ---------------------------------------------------

let db: Order[] = hasMockFlag('empty') ? [] : [...MOCK_ORDERS]
let nextNumber = 2049

export async function mockFetchOrders(): Promise<Order[]> {
  await delay(200)
  if (hasMockFlag('load-error')) throw new Error('Mock: захиалга ачаалахад алдаа')
  return [...db]
}

export async function mockFetchOrder(id: string): Promise<Order> {
  await delay(200)
  if (hasMockFlag('load-error')) throw new Error('Mock: захиалга ачаалахад алдаа')
  const order = db.find((o) => o.id === id)
  if (!order) throw new Error(`Захиалга олдсонгүй: ${id}`)
  return order
}

/**
 * Хадгалах төлбөрийн төлөв. Хаагдсан зээл өөрчлөгдөхгүй, зээлийг зөвхөн төлбөрийн хүсэлт хаана,
 * «Шууд төлөх» захиалга төлбөрийн хариултгүйгээр хүлээлцэгдэхгүй.
 */
function resolvePaymentStatus(
  status: OrderStatus,
  requested: OrderPaymentStatus,
  current?: OrderPaymentStatus,
): OrderPaymentStatus {
  if (current === 'credit-closed') return current
  if (requested === 'credit-closed') throw new Error('Зээлийг зөвхөн төлбөрийн хүсэлтээр хаана')
  if (needsHandoverPayment(status, requested)) throw new Error('Төлбөр авсан эсэхийг сонгоогүй байна')
  return requested
}

/** Төлбөрийн хүсэлт батлагдахад доторх зээлийн захиалгуудыг хаана. */
export function mockCloseOrderCredits(ids: string[]): void {
  db = db.map((o) => (ids.includes(o.id) && o.paymentStatus === 'credit' ? { ...o, paymentStatus: 'credit-closed' } : o))
}

export async function mockUpdateOrderStatus(
  id: string,
  status: OrderStatus,
  payment?: HandoverPayment,
): Promise<Order> {
  await delay(150)
  if (hasMockFlag('status-error')) throw new Error('Mock: төлөв өөрчлөхөд алдаа')
  const order = db.find((o) => o.id === id)
  if (!order) throw new Error(`Захиалга олдсонгүй: ${id}`)
  const paymentStatus = resolvePaymentStatus(status, payment ?? order.paymentStatus, order.paymentStatus)
  const updated: Order = { ...order, status, paymentStatus }
  db = db.map((o) => (o.id === id ? updated : o))
  return updated
}

/** Дараагийн захиалгын урьдчилсан дугаар. Эцсийн дугаарыг үүсгэх үед "сервер" онооно. */
export async function mockFetchNextOrderCode(): Promise<string> {
  await delay(100)
  return `Z-${nextNumber}`
}

/** Захиалгад өмнө нь байсан барааны нэр, үнэ хэвээр үлдэж, шинээр нэмсэн нь каталогийн үнээр орно. */
async function resolveItems(items: OrderInput['items'], originalItems: OrderItem[] = []): Promise<OrderItem[]> {
  const products = await mockFetchProducts()
  return items.map(({ productId, quantity }) => {
    const source =
      originalItems.find((i) => i.productId === productId) ?? products.find((p) => p.id === productId)
    if (!source) throw new Error(`Бараа олдсонгүй: ${productId}`)
    return { productId, name: source.name, boxPrice: source.boxPrice, quantity }
  })
}

export async function mockUpdateOrder(
  id: string,
  { customerId, status, paymentStatus, note, items }: OrderInput,
): Promise<Order> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: захиалга засахад алдаа')
  const order = db.find((o) => o.id === id)
  if (!order) throw new Error(`Захиалга олдсонгүй: ${id}`)
  const customer = MOCK_CUSTOMERS.find((c) => c.id === customerId)
  if (!customer) throw new Error(`Харилцагч олдсонгүй: ${customerId}`)

  const updated: Order = {
    ...order,
    customer,
    status,
    paymentStatus: resolvePaymentStatus(status, paymentStatus, order.paymentStatus),
    note,
    items: await resolveItems(items, order.items),
  }
  db = db.map((o) => (o.id === id ? updated : o))
  return updated
}

export async function mockCreateOrder({ customerId, status, paymentStatus, note, items }: OrderInput): Promise<Order> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: захиалга үүсгэхэд алдаа')
  const customer = MOCK_CUSTOMERS.find((c) => c.id === customerId)
  if (!customer) throw new Error(`Харилцагч олдсонгүй: ${customerId}`)

  const orderItems = await resolveItems(items)

  const number = nextNumber++
  const order: Order = {
    id: `o-${number}`,
    code: `Z-${number}`,
    createdAt: new Date().toISOString(),
    status,
    paymentStatus: resolvePaymentStatus(status, paymentStatus),
    customer,
    items: orderItems,
    note,
  }
  db = [order, ...db]
  return order
}
