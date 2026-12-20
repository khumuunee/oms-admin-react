/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 * Зөвхөн `src/services/shipmentService.ts` эндээс импортлох ёстой.
 *
 *  - `?mock=empty`      — ачилтын жагсаалт хоосон
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — ачилт үүсгэх API алдаа буцаана
 */
import { calcShipmentTotals } from '@/lib/shipments'
import { MOCK_CUSTOMERS } from '@/services/mock/customers.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import { mockFetchOrders } from '@/services/mock/orders.mock'
import type { Order } from '@/types/order'
import type { Shipment, ShipmentInput } from '@/types/shipment'

export const MOCK_SHIPMENTS: Shipment[] = [
  { id: 's-2409', code: 'АЧ-2409', market: 'Хархорин', createdAt: '2026-12-20T09:15:00+08:00', orderCount: 8, productTypeCount: 14, boxCount: 36, totalAmount: 1_840_000, status: 'new' },
  { id: 's-2408', code: 'АЧ-2408', market: 'Нарантуул 1', createdAt: '2026-12-19T16:40:00+08:00', orderCount: 6, productTypeCount: 11, boxCount: 24, totalAmount: 1_120_000, status: 'new' },
  { id: 's-2407', code: 'АЧ-2407', market: 'Sunday plaza 1', createdAt: '2026-12-18T11:05:00+08:00', orderCount: 5, productTypeCount: 9, boxCount: 18, totalAmount: 960_000, status: 'delivered' },
  { id: 's-2406', code: 'АЧ-2406', market: 'Дүнжингарав', createdAt: '2026-12-17T14:30:00+08:00', orderCount: 11, productTypeCount: 19, boxCount: 42, totalAmount: 2_310_000, status: 'delivered' },
  { id: 's-2405', code: 'АЧ-2405', market: 'Хархорин', createdAt: '2026-12-16T08:50:00+08:00', orderCount: 12, productTypeCount: 22, boxCount: 50, totalAmount: 2_850_000, status: 'delivered' },
]

// --- In-memory "сервер" ---------------------------------------------------

let shipmentsDb: Shipment[] = hasMockFlag('empty') ? [] : [...MOCK_SHIPMENTS]
/** Аль нэг ачилтад орсон захиалгын id-ууд */
const shippedOrderIds = new Set<string>()
let nextNumber = 2410

const failIfLoadError = () => {
  if (hasMockFlag('load-error')) throw new Error('Mock: ачилт ачаалахад алдаа')
}

/** Ачилтанд оруулж болох захиалга: баталгаажсан, өмнө нь ачилтад ороогүй. */
const isShippable = (order: Order, market: string) =>
  order.status === 'confirmed' && order.customer.market === market && !shippedOrderIds.has(order.id)

export async function mockFetchShipments(): Promise<Shipment[]> {
  await delay(200)
  failIfLoadError()
  return shipmentsDb.map((s) => ({ ...s }))
}

export async function mockFetchShipmentMarkets(): Promise<string[]> {
  await delay(100)
  failIfLoadError()
  return [...new Set(MOCK_CUSTOMERS.map((c) => c.market))]
}

export async function mockFetchShippableOrders(market: string): Promise<Order[]> {
  const orders = await mockFetchOrders()
  return orders.filter((o) => isShippable(o, market))
}

export async function mockCreateShipment({ market, orderIds }: ShipmentInput): Promise<Shipment> {
  await delay(300)
  if (hasMockFlag('save-error')) throw new Error('Mock: ачилт үүсгэхэд алдаа')
  const orders = (await mockFetchOrders()).filter((o) => orderIds.includes(o.id) && isShippable(o, market))
  if (orders.length === 0) throw new Error('Захиалга сонгоогүй байна')

  const number = nextNumber++
  const shipment: Shipment = {
    id: `s-${number}`,
    code: `АЧ-${number}`,
    market,
    createdAt: new Date().toISOString(),
    status: 'new',
    ...calcShipmentTotals(orders),
  }
  shipmentsDb = [shipment, ...shipmentsDb]
  orders.forEach((o) => shippedOrderIds.add(o.id))
  return shipment
}
