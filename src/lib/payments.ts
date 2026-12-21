import type { Option } from '@/types/common'
import type { Payment, PaymentStatus, PaymentStatusFilter } from '@/types/payment'

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  new: 'Шинэ',
  paid: 'Төлөгдсөн',
  returned: 'Буцаагдсан',
}

export const PAYMENT_STATUS_OPTIONS: Option<PaymentStatusFilter>[] = [
  { value: 'all', label: 'Бүгд' },
  { value: 'new', label: PAYMENT_STATUS_LABELS.new },
  { value: 'paid', label: PAYMENT_STATUS_LABELS.paid },
  { value: 'returned', label: PAYMENT_STATUS_LABELS.returned },
]

export const filterPayments = (payments: Payment[], status: PaymentStatusFilter) =>
  status === 'all' ? payments : payments.filter((p) => p.status === status)

export const paymentListPath = '/payments'
export const paymentDetailPath = (id: string) => `/payments/${id}`
