/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 * Зөвхөн `src/services/shipmentService.ts` эндээс импортлох ёстой.
 *
 *  - `?mock=empty`      — ачилт болон ачих захиалга хоосон
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — ачилт үүсгэх API алдаа буцаана
 */
import { calcShipmentTotals } from '@/lib/shipments'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { Shipment, ShipmentInput, ShipmentOrder, ShipmentOrderItem } from '@/types/shipment'

export const MOCK_SHIPMENTS: Shipment[] = [
  { id: 's-2409', code: 'АЧ-2409', market: 'Хархорин', createdAt: '2026-12-20T09:15:00+08:00', orderCount: 8, productTypeCount: 14, boxCount: 36, totalAmount: 1_840_000, status: 'new' },
  { id: 's-2408', code: 'АЧ-2408', market: 'Барс', createdAt: '2026-12-19T16:40:00+08:00', orderCount: 6, productTypeCount: 11, boxCount: 24, totalAmount: 1_120_000, status: 'new' },
  { id: 's-2407', code: 'АЧ-2407', market: 'Барс 2', createdAt: '2026-12-18T11:05:00+08:00', orderCount: 5, productTypeCount: 9, boxCount: 18, totalAmount: 960_000, status: 'delivered' },
  { id: 's-2406', code: 'АЧ-2406', market: 'Нарантуул', createdAt: '2026-12-17T14:30:00+08:00', orderCount: 11, productTypeCount: 19, boxCount: 42, totalAmount: 2_310_000, status: 'delivered' },
  { id: 's-2405', code: 'АЧ-2405', market: 'Хархорин', createdAt: '2026-12-16T08:50:00+08:00', orderCount: 12, productTypeCount: 22, boxCount: 50, totalAmount: 2_850_000, status: 'delivered' },
]

export const MOCK_SHIPMENT_MARKETS = ['Хархорин', 'Барс', 'Барс 2', 'Нарантуул']

const item = (productId: string, name: string, category: string) => (boxes: number, amount: number): ShipmentOrderItem => ({
  productId,
  name,
  category,
  boxes,
  amount,
})

const aaruul = item('p-001', 'Хатаасан ааруул 500гр', 'Хүнс')
const rashaan = item('p-002', 'Сэлэнгэ рашаан 1.5л', 'Ундаа ус')
const cleaner = item('p-004', 'Ариутгагч шингэн 5л', 'Гэр ахуй')
const chocolate = item('p-003', 'Алтан говь шоколад 200гр', 'Амттан')
const teaSnack = item('p-005', 'Цайны идээ 250гр', 'Хүнс')
const oliveOil = item('p-006', 'Оливын тос 1л', 'Хүнс')

export const MOCK_SHIPPABLE_ORDERS: ShipmentOrder[] = [
  {
    id: 'zx-1042', code: 'ЗХ-1042', market: 'Хархорин', stall: 'А-12', contactName: 'Д.Батбаяр', phone: '9911-4520',
    items: [aaruul(2, 360_000), rashaan(4, 96_000), cleaner(2, 136_000), chocolate(2, 28_800), teaSnack(2, 19_200)],
  },
  {
    id: 'zx-1041', code: 'ЗХ-1041', market: 'Хархорин', stall: 'Б-04', contactName: 'С.Оюунчимэг', phone: '8810-3214',
    items: [aaruul(1, 180_000), rashaan(5, 120_000), chocolate(1, 144_000), cleaner(3, 76_000)],
  },
  {
    id: 'zx-1040', code: 'ЗХ-1040', market: 'Хархорин', stall: 'В-18', contactName: 'Э.Ганзориг', phone: '9908-7741',
    items: [aaruul(2, 360_000), rashaan(6, 144_000), chocolate(1, 104_000), cleaner(2, 44_000), oliveOil(3, 28_000)],
  },
  {
    id: 'zx-1039', code: 'ЗХ-1039', market: 'Хархорин', stall: 'Г-07', contactName: 'Б.Сарантуяа', phone: '8912-6055',
    items: [aaruul(1, 180_000), rashaan(4, 96_000), cleaner(3, 134_000)],
  },
  {
    id: 'zx-1038', code: 'ЗХ-1038', market: 'Барс', stall: 'Д-21', contactName: 'Г.Тэмүүлэн', phone: '9191-7402',
    items: [chocolate(2, 288_000), teaSnack(4, 38_400)],
  },
  {
    id: 'zx-1037', code: 'ЗХ-1037', market: 'Барс', stall: 'Е-03', contactName: 'О.Мөнхцэцэг', phone: '9908-1564',
    items: [rashaan(8, 192_000), oliveOil(2, 18_000)],
  },
  {
    id: 'zx-1036', code: 'ЗХ-1036', market: 'Нарантуул', stall: '320А', contactName: 'Б.Батболд', phone: '9911-4820',
    items: [aaruul(3, 540_000), cleaner(1, 68_000)],
  },
]

// --- In-memory "сервер" ---------------------------------------------------

const isEmpty = hasMockFlag('empty')
let shipmentsDb: Shipment[] = isEmpty ? [] : [...MOCK_SHIPMENTS]
/** Ачилтанд ороогүй захиалгууд. Ачилт үүсэхэд оруулсан захиалгууд эндээс хасагдана. */
let shippableDb: ShipmentOrder[] = isEmpty ? [] : [...MOCK_SHIPPABLE_ORDERS]
let nextNumber = 2410

const failIfLoadError = () => {
  if (hasMockFlag('load-error')) throw new Error('Mock: ачилт ачаалахад алдаа')
}

export async function mockFetchShipments(): Promise<Shipment[]> {
  await delay(200)
  failIfLoadError()
  return shipmentsDb.map((s) => ({ ...s }))
}

export async function mockFetchShipmentMarkets(): Promise<string[]> {
  await delay(100)
  failIfLoadError()
  return [...MOCK_SHIPMENT_MARKETS]
}

export async function mockFetchShippableOrders(market: string): Promise<ShipmentOrder[]> {
  await delay(200)
  failIfLoadError()
  return shippableDb.filter((o) => o.market === market)
}

export async function mockCreateShipment({ market, orderIds }: ShipmentInput): Promise<Shipment> {
  await delay(300)
  if (hasMockFlag('save-error')) throw new Error('Mock: ачилт үүсгэхэд алдаа')
  const orders = shippableDb.filter((o) => o.market === market && orderIds.includes(o.id))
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
  shippableDb = shippableDb.filter((o) => !orderIds.includes(o.id))
  return shipment
}
