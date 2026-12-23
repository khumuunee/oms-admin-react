import type { Payment } from '@oms/shared/types/payment'
import {
  mockApprovePayment,
  mockFetchPayment,
  mockFetchPayments,
  mockReturnPayment,
} from '@/services/mock/payments.mock'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.

export function getPayments(): Promise<Payment[]> {
  return mockFetchPayments() // → GET /payments
}

export function getPayment(id: string): Promise<Payment> {
  return mockFetchPayment(id) // → GET /payments/:id
}

export function approvePayment(id: string): Promise<Payment> {
  return mockApprovePayment(id) // → POST /payments/:id/approve
}

export function returnPayment(id: string, reason: string): Promise<Payment> {
  return mockReturnPayment(id, reason) // → POST /payments/:id/return { reason }
}
