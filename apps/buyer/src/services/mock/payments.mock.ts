/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед энэ файлыг бүхэлд нь устгана.
 * Admin-ы mock-той холбоогүй: илгээсэн хүсэлт admin-д харагдахгүй, refresh хийхэд арилна.
 *  - `?mock=empty`      — хүсэлтгүй (захиалга ч хоосон)
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 *  - `?mock=save-error` — хүсэлт илгээх API алдаа буцаана
 */
import { getPayableOrders, sumPaymentOrders } from '@/lib/payments'
import { mockRequireUserId } from '@/services/mock/auth.mock'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import { mockUserOrders } from '@/services/mock/orders.mock'
import type { BankAccount, MyPayment, PaymentInput } from '@/types/payment'

interface PaymentRecord {
  userId: string
  payment: MyPayment
}

// TODO: жинхэнэ дансны мэдээллийг сервер буцаана.
const BANK_ACCOUNT: BankAccount = {
  bankName: 'Жишээ банк',
  accountNumber: '0000000000',
  accountName: 'Жишээ ХХК',
}

const SEEDS: PaymentRecord[] = [
  {
    userId: 'c-004',
    payment: {
      id: 'pay-1023',
      code: 'ТӨ-1023',
      createdAt: '2026-12-19T15:30:00+08:00',
      status: 'new',
      orders: [
        {
          orderId: 'o-2036',
          code: 'Z-2036',
          createdAt: '2026-12-08T13:25:00+08:00',
          boxCount: 4,
          productTypeCount: 1,
          amount: 272_000,
        },
      ],
      totalAmount: 272_000,
    },
  },
  {
    userId: 'c-001',
    payment: {
      id: 'pay-1022',
      code: 'ТӨ-1022',
      createdAt: '2026-12-18T12:05:00+08:00',
      status: 'returned',
      orders: [
        {
          orderId: 'o-2034',
          code: 'Z-2034',
          createdAt: '2026-12-06T10:05:00+08:00',
          boxCount: 2,
          productTypeCount: 1,
          amount: 360_000,
        },
      ],
      totalAmount: 360_000,
      returnReason: 'Шилжүүлсэн дүн захиалгын дүнгээс зөрүүтэй байна',
      resolvedAt: '2026-12-18T14:20:00+08:00',
    },
  },
  {
    userId: 'c-001',
    payment: {
      id: 'pay-1021',
      code: 'ТӨ-1021',
      createdAt: '2026-12-10T16:45:00+08:00',
      status: 'paid',
      orders: [
        {
          orderId: 'o-2031',
          code: 'Z-2031',
          createdAt: '2026-12-03T11:30:00+08:00',
          boxCount: 12,
          productTypeCount: 1,
          amount: 288_000,
        },
      ],
      totalAmount: 288_000,
      resolvedAt: '2026-12-10T17:10:00+08:00',
    },
  },
]

/** Шинэ нь эхэндээ */
let db: PaymentRecord[] = hasMockFlag('empty') ? [] : SEEDS
let nextNumber = 1025

const failIfLoadError = () => {
  if (hasMockFlag('load-error')) throw new Error('Mock: төлбөр ачаалахад алдаа')
}

const userPayments = (userId: string) => db.filter((r) => r.userId === userId).map((r) => r.payment)

export async function mockFetchPayments(csrfToken: string): Promise<MyPayment[]> {
  await delay(200)
  failIfLoadError()
  return userPayments(mockRequireUserId(csrfToken))
}

export async function mockFetchPayment(csrfToken: string, id: string): Promise<MyPayment> {
  await delay(150)
  failIfLoadError()
  const payment = userPayments(mockRequireUserId(csrfToken)).find((p) => p.id === id)
  if (!payment) throw new Error(`Төлбөр олдсонгүй: ${id}`)
  return payment
}

export async function mockFetchBankAccount(csrfToken: string): Promise<BankAccount> {
  await delay(150)
  failIfLoadError()
  mockRequireUserId(csrfToken)
  return BANK_ACCOUNT
}

export async function mockCreatePayment(csrfToken: string, { orderIds }: PaymentInput): Promise<MyPayment> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: төлбөрийн хүсэлт илгээхэд алдаа')
  const userId = mockRequireUserId(csrfToken)
  const orders = getPayableOrders(mockUserOrders(userId), userPayments(userId)).filter((o) =>
    orderIds.includes(o.orderId),
  )
  if (orders.length === 0 || orders.length !== orderIds.length) throw new Error('Төлөх боломжгүй захиалга байна')

  const number = nextNumber++
  const payment: MyPayment = {
    id: `pay-${number}`,
    code: `ТӨ-${number}`,
    createdAt: new Date().toISOString(),
    status: 'new',
    orders,
    totalAmount: sumPaymentOrders(orders),
  }
  db = [{ userId, payment }, ...db]
  return payment
}
