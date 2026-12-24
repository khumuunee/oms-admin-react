/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 * Зөвхөн `src/services/shipmentService.ts` эндээс импортлох ёстой.
 *
 *  - `?mock=empty`      — ачилтын жагсаалт хоосон
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — ачилт үүсгэх / засах, захиалга хүлээлцэх API алдаа буцаана
 */
import type { Order } from '@oms/shared/types/order'
import { calcShipmentTotals } from '@/lib/shipments'
import { MOCK_CUSTOMERS } from '@/services/mock/customers.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import { MOCK_ORDERS, mockFetchOrders, mockUpdateOrderStatus } from '@/services/mock/orders.mock'
import type { HandoverPayment } from '@/types/order'
import type { Shipment, ShipmentInput, ShipmentStatus, ShipmentUpdateInput } from '@/types/shipment'

interface ShipmentSeed {
  number: number
  market: string
  createdAt: string
  status: ShipmentStatus
  orderIds: string[]
}

/** Нийлбэрийг захиалгуудаас тооцож ачилт үүсгэнэ. */
const toShipment = ({ number, orderIds, ...rest }: ShipmentSeed, orders: Order[]): Shipment => ({
  id: `s-${number}`,
  code: `АЧ-${number}`,
  orderIds,
  ...rest,
  ...calcShipmentTotals(orders.filter((o) => orderIds.includes(o.id))),
})

const SEEDS: ShipmentSeed[] = [
  { number: 2409, market: 'Хархорин', createdAt: '2026-12-20T09:15:00+08:00', status: 'delivered', orderIds: ['o-2042'] },
  { number: 2408, market: 'Нарантуул 1', createdAt: '2026-12-19T10:40:00+08:00', status: 'in-progress', orderIds: ['o-2041', 'o-2040'] },
  { number: 2407, market: 'Дүнжингарав', createdAt: '2026-12-18T11:05:00+08:00', status: 'delivered', orderIds: ['o-2046'] },
  { number: 2406, market: 'Бөмбөгөр шинэ', createdAt: '2026-12-17T14:30:00+08:00', status: 'delivered', orderIds: ['o-2044'] },
]

export const MOCK_SHIPMENTS: Shipment[] = SEEDS.map((seed) => toShipment(seed, MOCK_ORDERS))

// --- In-memory "сервер" ---------------------------------------------------

let shipmentsDb: Shipment[] = hasMockFlag('empty') ? [] : [...MOCK_SHIPMENTS]
let nextNumber = 2410

const failIfLoadError = () => {
  if (hasMockFlag('load-error')) throw new Error('Mock: ачилт ачаалахад алдаа')
}

const failIfSaveError = () => {
  if (hasMockFlag('save-error')) throw new Error('Mock: ачилт хадгалахад алдаа')
}

/** Аль нэг ачилтад (`exceptId`-аас бусад) орсон эсэх */
const isInOtherShipment = (orderId: string, exceptId?: string) =>
  shipmentsDb.some((s) => s.id !== exceptId && s.orderIds.includes(orderId))

/**
 * Ачилтанд оруулж болох захиалга: тухайн ачилтад аль хэдийн орсон, эсвэл
 * баталгаажсан бөгөөд өөр ачилтад ороогүй.
 */
const isShippable = (order: Order, market: string, shipmentId?: string) => {
  if (order.customer.market !== market) return false
  const shipment = shipmentsDb.find((s) => s.id === shipmentId)
  if (shipment?.orderIds.includes(order.id)) return true
  return order.status === 'confirmed' && !isInOtherShipment(order.id, shipmentId)
}

const findShipment = (id: string) => {
  const shipment = shipmentsDb.find((s) => s.id === id)
  if (!shipment) throw new Error(`Ачилт олдсонгүй: ${id}`)
  return shipment
}

export async function mockFetchShipments(): Promise<Shipment[]> {
  await delay(200)
  failIfLoadError()
  return shipmentsDb.map((s) => ({ ...s }))
}

export async function mockFetchShipment(id: string): Promise<Shipment> {
  await delay(150)
  failIfLoadError()
  return { ...findShipment(id) }
}

export async function mockFetchShipmentMarkets(): Promise<string[]> {
  await delay(100)
  failIfLoadError()
  return [...new Set(MOCK_CUSTOMERS.map((c) => c.market).filter(Boolean))]
}

/** `shipmentId` өгвөл тухайн ачилтын захиалгууд ч багтана (засах үед). */
export async function mockFetchShippableOrders(market: string, shipmentId?: string): Promise<Order[]> {
  const orders = await mockFetchOrders()
  return orders.filter((o) => isShippable(o, market, shipmentId))
}

async function resolveOrders(market: string, orderIds: string[], shipmentId?: string): Promise<Order[]> {
  const orders = (await mockFetchOrders()).filter((o) => orderIds.includes(o.id) && isShippable(o, market, shipmentId))
  if (orders.length === 0) throw new Error('Захиалга сонгоогүй байна')
  return orders
}

export async function mockCreateShipment({ market, orderIds }: ShipmentInput): Promise<Shipment> {
  await delay(300)
  failIfSaveError()
  const orders = await resolveOrders(market, orderIds)
  const shipment = toShipment(
    { number: nextNumber++, market, createdAt: new Date().toISOString(), status: 'new', orderIds: orders.map((o) => o.id) },
    orders,
  )
  shipmentsDb = [shipment, ...shipmentsDb]
  return shipment
}

export async function mockUpdateShipment(id: string, { orderIds }: ShipmentUpdateInput): Promise<Shipment> {
  await delay(300)
  failIfSaveError()
  const current = findShipment(id)
  if (current.status === 'delivered') throw new Error('Хүргэгдсэн ачилтыг засах боломжгүй')
  const currentOrders = await mockFetchShipmentOrders(id)
  if (currentOrders.some((o) => o.status === 'handed-over' && !orderIds.includes(o.id))) {
    throw new Error('Хүлээлцсэн захиалгыг ачилтаас хасах боломжгүй')
  }
  const orders = await resolveOrders(current.market, orderIds, id)
  const updated: Shipment = { ...current, orderIds: orders.map((o) => o.id), ...calcShipmentTotals(orders) }
  shipmentsDb = shipmentsDb.map((s) => (s.id === id ? updated : s))
  return updated
}

/** Ачилтад орсон захиалгууд (ачилтын дарааллаар). */
export async function mockFetchShipmentOrders(id: string): Promise<Order[]> {
  const orders = await mockFetchOrders()
  const { orderIds } = findShipment(id)
  return orderIds.flatMap((orderId) => orders.find((o) => o.id === orderId) ?? [])
}

/** Захиалгыг хүлээлцэнэ. Ачилт "Хүргэж байна", бүгд хүлээлцэгдвэл "Хүргэгдсэн" болно. */
export async function mockHandOverShipmentOrder(
  shipmentId: string,
  orderId: string,
  payment?: HandoverPayment,
): Promise<Order> {
  await delay(200)
  failIfSaveError()
  const shipment = findShipment(shipmentId)
  if (!shipment.orderIds.includes(orderId)) throw new Error('Захиалга энэ ачилтад ороогүй')
  const updated = await mockUpdateOrderStatus(orderId, 'handed-over', payment)
  const orders = await mockFetchShipmentOrders(shipmentId)
  const status: ShipmentStatus = orders.every((o) => o.status === 'handed-over') ? 'delivered' : 'in-progress'
  shipmentsDb = shipmentsDb.map((s) => (s.id === shipmentId ? { ...s, status } : s))
  return updated
}
