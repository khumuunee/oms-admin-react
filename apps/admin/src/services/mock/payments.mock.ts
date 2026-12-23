/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед устгана.
 * Зөвхөн `src/services/paymentService.ts` эндээс импортлох ёстой.
 *
 *  - `?mock=empty`      — төлбөрийн жагсаалт хоосон
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — батлах / буцаах API алдаа буцаана
 */
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Payment, PaymentOrder } from '@oms/shared/types/payment'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import { MOCK_ORDERS, mockCloseOrderCredits } from '@/services/mock/orders.mock'

interface PaymentSeed extends Pick<Payment, 'createdAt' | 'status' | 'returnReason' | 'resolvedAt'> {
  number: number
  /** Нэг харилцагчийн захиалгууд */
  orderIds: string[]
}

const toPayment = ({ number, orderIds, ...rest }: PaymentSeed): Payment => {
  const source = MOCK_ORDERS.filter((o) => orderIds.includes(o.id))
  const orders = source.map(
    ({ id, code, createdAt, items }): PaymentOrder => ({
      orderId: id,
      code,
      createdAt,
      boxCount: countOrderBoxes(items),
      productTypeCount: items.length,
      amount: calcOrderTotal(items),
    }),
  )
  return {
    id: `pay-${number}`,
    code: `ТӨ-${number}`,
    customer: source[0].customer,
    orders,
    totalAmount: orders.reduce((sum, o) => sum + o.amount, 0),
    ...rest,
  }
}

const SEEDS: PaymentSeed[] = [
  { number: 1024, createdAt: '2026-12-20T10:15:00+08:00', status: 'new', orderIds: ['o-2045', 'o-2042'] },
  { number: 1023, createdAt: '2026-12-19T15:30:00+08:00', status: 'new', orderIds: ['o-2041'] },
  {
    number: 1022,
    createdAt: '2026-12-18T12:05:00+08:00',
    status: 'returned',
    orderIds: ['o-2043'],
    returnReason: 'Шилжүүлсэн дүн захиалгын дүнгээс зөрүүтэй байна',
    resolvedAt: '2026-12-18T14:20:00+08:00',
  },
  {
    number: 1021,
    createdAt: '2026-12-17T16:45:00+08:00',
    status: 'paid',
    orderIds: ['o-2044'],
    resolvedAt: '2026-12-17T17:10:00+08:00',
  },
]

// --- In-memory "сервер" ---------------------------------------------------

let paymentsDb: Payment[] = hasMockFlag('empty') ? [] : SEEDS.map(toPayment)

const failIfLoadError = () => {
  if (hasMockFlag('load-error')) throw new Error('Mock: төлбөр ачаалахад алдаа')
}

const findPayment = (id: string) => {
  const payment = paymentsDb.find((p) => p.id === id)
  if (!payment) throw new Error(`Төлбөр олдсонгүй: ${id}`)
  return payment
}

export async function mockFetchPayments(): Promise<Payment[]> {
  await delay(200)
  failIfLoadError()
  return [...paymentsDb]
}

export async function mockFetchPayment(id: string): Promise<Payment> {
  await delay(150)
  failIfLoadError()
  return findPayment(id)
}

/** Зөвхөн шинэ хүсэлтийг шийдвэрлэнэ. */
async function resolvePayment(id: string, changes: Pick<Payment, 'status' | 'returnReason'>): Promise<Payment> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: төлбөр шийдвэрлэхэд алдаа')
  const payment = findPayment(id)
  if (payment.status !== 'new') throw new Error('Төлбөрийн хүсэлт аль хэдийн шийдвэрлэгдсэн')
  const updated: Payment = { ...payment, ...changes, resolvedAt: new Date().toISOString() }
  paymentsDb = paymentsDb.map((p) => (p.id === id ? updated : p))
  return updated
}

export async function mockApprovePayment(id: string): Promise<Payment> {
  const payment = await resolvePayment(id, { status: 'paid' })
  mockCloseOrderCredits(payment.orders.map((o) => o.orderId))
  return payment
}

export async function mockReturnPayment(id: string, reason: string): Promise<Payment> {
  const returnReason = reason.trim()
  if (!returnReason) throw new Error('Буцаах шалтгаан оруулаагүй байна')
  return resolvePayment(id, { status: 'returned', returnReason })
}
