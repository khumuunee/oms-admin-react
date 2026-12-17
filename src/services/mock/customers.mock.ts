/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 */
import { delay } from '@/services/mock/mockUtils'
import type { Customer } from '@/types/customer'

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c-001', stallName: 'Нарантуул 1 - 320А', contactName: 'Б. Батболд', phone: '+976 9911-4820' },
  { id: 'c-002', stallName: 'Sunday plaza 1 - 3 - 35 лангуу', contactName: 'Д. Сарантуяа', phone: '+976 8805-3190' },
  { id: 'c-003', stallName: 'Дүнжингарав - 67Б', contactName: 'Г. Тэмүүлэн', phone: '+976 9191-7402' },
  { id: 'c-004', stallName: 'Хархорин - 86А', contactName: 'О. Мөнхцэцэг', phone: '+976 9908-1564' },
  { id: 'c-005', stallName: 'Бөмбөгөр шинэ - 3А 323', contactName: 'Н. Энхтайван', phone: '+976 9922-6031' },
]

export async function mockFetchCustomers(): Promise<Customer[]> {
  await delay(150)
  return MOCK_CUSTOMERS.map((c) => ({ ...c }))
}
