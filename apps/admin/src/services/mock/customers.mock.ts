/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 *  - `?mock=no-customers` — харилцагчийн жагсаалт хоосон
 *  - `?mock=load-error`   — харилцагч ачаалах API алдаа буцаана
 *  - `?mock=save-error`   — харилцагч нэмэх / засах API алдаа буцаана
 */
import { toFullPhone, toLocalPhone } from '@oms/shared/lib/phone'
import type { Customer } from '@oms/shared/types/customer'
import { PhoneTakenError } from '@/lib/customerError'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { CustomerInput } from '@/types/customer'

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

const failIfLoadError = () => {
  if (hasMockFlag('load-error')) throw new Error('Mock: харилцагч ачаалахад алдаа')
}

const failIfSaveError = () => {
  if (hasMockFlag('save-error')) throw new Error('Mock: харилцагч хадгалахад алдаа')
}

const findCustomer = (id: string) => {
  const customer = MOCK_CUSTOMERS.find((c) => c.id === id)
  if (!customer) throw new Error(`Харилцагч олдсонгүй: ${id}`)
  return customer
}

const failIfPhoneTaken = (phone: string, exceptId?: string) => {
  if (MOCK_CUSTOMERS.some((c) => c.id !== exceptId && toLocalPhone(c.phone) === phone)) throw new PhoneTakenError()
}

const toPhones = ({ phone, extraPhone }: Pick<CustomerInput, 'phone' | 'extraPhone'>): Pick<Customer, 'phone' | 'extraPhone'> => ({
  phone: toFullPhone(phone),
  extraPhone: extraPhone ? toFullPhone(extraPhone) : undefined,
})

let nextNumber = MOCK_CUSTOMERS.length + 1

/** Шинэ харилцагчийг жагсаалтын эхэнд нэмнэ (бүртгүүлэх хүсэлт батлахад ч ашиглана). */
export function addMockCustomer({ phone, extraPhone, ...rest }: CustomerInput): Customer {
  failIfPhoneTaken(phone)
  const id = `c-${String(nextNumber++).padStart(3, '0')}`
  const customer: Customer = { id, ...rest, ...toPhones({ phone, extraPhone }) }
  MOCK_CUSTOMERS.unshift(customer)
  return customer
}

export async function mockFetchCustomers(): Promise<Customer[]> {
  await delay(150)
  failIfLoadError()
  if (hasMockFlag('no-customers')) return []
  return MOCK_CUSTOMERS.map((c) => ({ ...c }))
}

export async function mockFetchCustomer(id: string): Promise<Customer> {
  await delay(150)
  failIfLoadError()
  return { ...findCustomer(id) }
}

export async function mockCreateCustomer(input: CustomerInput): Promise<Customer> {
  await delay(250)
  failIfSaveError()
  return { ...addMockCustomer(input) }
}

/** Объектыг газар дээр нь өөрчилнө: mock захиалга, төлбөр ижил объект руу заадаг тул шинэ мэдээлэл тэнд ч харагдана. */
export async function mockUpdateCustomer(id: string, { phone, extraPhone, ...rest }: CustomerInput): Promise<Customer> {
  await delay(250)
  failIfSaveError()
  const customer = findCustomer(id)
  failIfPhoneTaken(phone, id)
  return { ...Object.assign(customer, rest, toPhones({ phone, extraPhone })) }
}
