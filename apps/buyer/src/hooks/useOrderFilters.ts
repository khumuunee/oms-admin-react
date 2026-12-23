import { useMemo, useState } from 'react'
import { INITIAL_ORDER_FILTERS } from '@oms/shared/lib/orders'
import type { OrderFilterState } from '@oms/shared/types/order'
import { filterOrders } from '@/lib/orderFilters'
import type { MyOrder } from '@/types/order'

export function useOrderFilters(orders: MyOrder[]) {
  const [filters, setFilters] = useState<OrderFilterState>(INITIAL_ORDER_FILTERS)

  const updateFilter = <K extends keyof OrderFilterState>(key: K, value: OrderFilterState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const filtered = useMemo(() => filterOrders(orders, filters), [orders, filters])

  return { filters, updateFilter, filtered }
}
