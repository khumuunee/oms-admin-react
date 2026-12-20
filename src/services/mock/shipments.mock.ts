/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 * Зөвхөн `src/services/shipmentService.ts` эндээс импортлох ёстой.
 *
 *  - `?mock=empty`      — хоосон жагсаалт
 *  - `?mock=load-error` — жагсаалт ачаалах API алдаа буцаана
 */
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { Shipment } from '@/types/shipment'

export const MOCK_SHIPMENTS: Shipment[] = [
  { id: 's-2409', code: 'АЧ-2409', market: 'Хархорин', createdAt: '2026-12-20T09:15:00+08:00', orderCount: 8, productTypeCount: 14, boxCount: 36, totalAmount: 1_840_000, status: 'new' },
  { id: 's-2408', code: 'АЧ-2408', market: 'Барс', createdAt: '2026-12-19T16:40:00+08:00', orderCount: 6, productTypeCount: 11, boxCount: 24, totalAmount: 1_120_000, status: 'new' },
  { id: 's-2407', code: 'АЧ-2407', market: 'Барс 2', createdAt: '2026-12-18T11:05:00+08:00', orderCount: 5, productTypeCount: 9, boxCount: 18, totalAmount: 960_000, status: 'delivered' },
  { id: 's-2406', code: 'АЧ-2406', market: 'Нарантуул', createdAt: '2026-12-17T14:30:00+08:00', orderCount: 11, productTypeCount: 19, boxCount: 42, totalAmount: 2_310_000, status: 'delivered' },
  { id: 's-2405', code: 'АЧ-2405', market: 'Хархорин', createdAt: '2026-12-16T08:50:00+08:00', orderCount: 12, productTypeCount: 22, boxCount: 50, totalAmount: 2_850_000, status: 'delivered' },
]

export async function mockFetchShipments(): Promise<Shipment[]> {
  await delay(200)
  if (hasMockFlag('load-error')) throw new Error('Mock: ачилт ачаалахад алдаа')
  return hasMockFlag('empty') ? [] : MOCK_SHIPMENTS.map((s) => ({ ...s }))
}
