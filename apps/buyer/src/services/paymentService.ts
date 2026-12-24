import type { BankAccount, MyPayment, PaymentInput } from '@/types/payment'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино (`credentials: 'include'`, `X-CSRF-Token`).
import {
  mockCreatePayment,
  mockFetchBankAccount,
  mockFetchPayment,
  mockFetchPayments,
} from '@/services/mock/payments.mock'

export function getMyPayments(csrfToken: string): Promise<MyPayment[]> {
  return mockFetchPayments(csrfToken) // → GET /me/payments
}

export function getMyPayment(csrfToken: string, id: string): Promise<MyPayment> {
  return mockFetchPayment(csrfToken, id) // → GET /me/payments/:id
}

/** Сервер захиалга бүр өөрийнх нь, төлөх боломжтой, өөр нээлттэй хүсэлтэд ороогүйг шалгаж, дүнг тооцно. */
export function createPayment(csrfToken: string, input: PaymentInput): Promise<MyPayment> {
  return mockCreatePayment(csrfToken, input) // → POST /me/payments
}

export function getBankAccount(csrfToken: string): Promise<BankAccount> {
  return mockFetchBankAccount(csrfToken) // → GET /payment-account
}
