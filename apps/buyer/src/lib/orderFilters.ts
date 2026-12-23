import { formatDateTime } from '@oms/shared/lib/format'
import type { OrderFilterState } from '@oms/shared/types/order'
import type { MyOrder } from '@/types/order'

/** Дугаар, огноо, барааны нэрээр хайна. */
function matchesSearch({ code, createdAt, items }: MyOrder, query: string): boolean {
  if (!query) return true
  return [`#${code}`, formatDateTime(createdAt), ...items.map((i) => i.name)].join('\n').toLowerCase().includes(query)
}

export function filterOrders(orders: MyOrder[], { search, status }: OrderFilterState): MyOrder[] {
  const query = search.trim().toLowerCase()
  return orders.filter((o) => (status === 'all' || o.status === status) && matchesSearch(o, query))
}
