import { useMemo, useState } from 'react'
import type { Payment } from '@oms/shared/types/payment'
import { filterPayments, INITIAL_PAYMENT_FILTERS } from '@/lib/payments'
import type { PaymentFilterState } from '@/types/payment'

export function usePaymentFilters(payments: Payment[]) {
  const [filters, setFilters] = useState<PaymentFilterState>(INITIAL_PAYMENT_FILTERS)

  const updateFilter = <K extends keyof PaymentFilterState>(key: K, value: PaymentFilterState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const filtered = useMemo(() => filterPayments(payments, filters), [payments, filters])

  return { filters, updateFilter, filtered }
}
