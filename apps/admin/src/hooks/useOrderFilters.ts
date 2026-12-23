import { useMemo, useState } from 'react'
import { filterOrders, INITIAL_ORDER_FILTERS } from '@/lib/orders'
import type { Order, OrderFilterState } from '@/types/order'

export function useOrderFilters(orders: Order[]) {
  const [filters, setFilters] = useState<OrderFilterState>(INITIAL_ORDER_FILTERS)

  const updateFilter = <K extends keyof OrderFilterState>(key: K, value: OrderFilterState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const filtered = useMemo(() => filterOrders(orders, filters), [orders, filters])

  return { filters, updateFilter, filtered }
}
