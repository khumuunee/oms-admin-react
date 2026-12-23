import { useMemo, useState } from 'react'
import type { Order } from '@oms/shared/types/order'
import { ALL_CUSTOMERS, createOrderReportFilters, filterReportOrders, validateReportDates } from '@/lib/orderReport'
import type { OrderReportFilterState } from '@/types/report'

/** `filters` — формын ноорог, `applied` — «Хайх» дарж хэрэгжүүлсэн шүүлтүүр. */
export function useOrderReport(orders: Order[]) {
  const [filters, setFilters] = useState<OrderReportFilterState>(createOrderReportFilters)
  const [applied, setApplied] = useState(filters)
  const [dateError, setDateError] = useState<string>()

  const updateFilter = <K extends keyof OrderReportFilterState>(key: K, value: OrderReportFilterState[K]) => {
    setDateError(undefined)
    // Зах солигдоход өмнөх захын лангуу сонголтод үлдэхгүй
    setFilters((prev) => ({ ...prev, ...(key === 'market' && { customerId: ALL_CUSTOMERS }), [key]: value }))
  }

  const search = () => {
    const error = validateReportDates(filters)
    setDateError(error)
    if (!error) setApplied(filters)
  }

  const reset = () => {
    const initial = createOrderReportFilters()
    setDateError(undefined)
    setFilters(initial)
    setApplied(initial)
  }

  const filtered = useMemo(() => filterReportOrders(orders, applied), [orders, applied])

  return { filters, applied, dateError, filtered, updateFilter, search, reset }
}
