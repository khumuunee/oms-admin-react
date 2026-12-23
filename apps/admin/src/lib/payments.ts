import type { Option } from '@oms/shared/types/common'
import type { Payment, PaymentStatus } from '@oms/shared/types/payment'
import { getCustomerLabel, matchesPhone } from '@/lib/customers'
import { ALL_MARKETS } from '@/lib/shipments'
import type { PaymentFilterState, PaymentStatusFilter } from '@/types/payment'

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

export const INITIAL_PAYMENT_FILTERS: PaymentFilterState = { search: '', market: ALL_MARKETS, status: 'all' }

/** Хүсэлтийн дугаар, зах, лангуу, нэр, утсаар хайна. */
function matchesSearch({ code, customer }: Payment, query: string): boolean {
  if (!query) return true
  const text = [`#${code}`, getCustomerLabel(customer), customer.contactName, customer.phone].join('\n').toLowerCase()
  return text.includes(query) || matchesPhone(customer.phone, query)
}

export function filterPayments(payments: Payment[], { search, market, status }: PaymentFilterState): Payment[] {
  const query = search.trim().toLowerCase()
  return payments.filter(
    (p) =>
      (market === ALL_MARKETS || p.customer.market === market) &&
      (status === 'all' || p.status === status) &&
      matchesSearch(p, query),
  )
}

export const paymentListPath = '/payments'
export const paymentDetailPath = (id: string) => `/payments/${id}`
