/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 *  - `?mock=load-error` — харилцагч ачаалах API алдаа буцаана
 */
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { Customer } from '@/types/customer'

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c-001', market: 'Нарантуул 1', stall: '320А', contactName: 'Б. Батболд', phone: '+976 9911-4820' },
  { id: 'c-002', market: 'Sunday plaza 1', stall: '3 - 35 лангуу', contactName: 'Д. Сарантуяа', phone: '+976 8805-3190' },
  { id: 'c-003', market: 'Дүнжингарав', stall: '67Б', contactName: 'Г. Тэмүүлэн', phone: '+976 9191-7402' },
  { id: 'c-004', market: 'Хархорин', stall: '86А', contactName: 'О. Мөнхцэцэг', phone: '+976 9908-1564' },
  { id: 'c-005', market: 'Бөмбөгөр шинэ', stall: '3А 323', contactName: 'Н. Энхтайван', phone: '+976 9922-6031' },
  { id: 'c-006', market: 'Нарантуул 1', stall: '115Б', contactName: 'Т. Ганбаатар', phone: '+976 9912-3340' },
  { id: 'c-007', market: 'Нарантуул 1', stall: '204В', contactName: 'С. Оюунчимэг', phone: '+976 9905-7120' },
  { id: 'c-008', market: 'Sunday plaza 1', stall: '2 - 18 лангуу', contactName: 'Б. Энхжаргал', phone: '+976 8811-2450' },
  { id: 'c-009', market: 'Дүнжингарав', stall: '42А', contactName: 'Ж. Мөнхбат', phone: '+976 9198-4012' },
  { id: 'c-010', market: 'Хархорин', stall: '12Б', contactName: 'Ц. Болормаа', phone: '+976 9904-8821' },
  { id: 'c-011', market: 'Бөмбөгөр шинэ', stall: '2Б 114', contactName: 'Д. Төмөрбаатар', phone: '+976 9925-1109' },
]

export async function mockFetchCustomers(): Promise<Customer[]> {
  await delay(150)
  if (hasMockFlag('load-error')) throw new Error('Mock: харилцагч ачаалахад алдаа')
  return MOCK_CUSTOMERS.map((c) => ({ ...c }))
}
