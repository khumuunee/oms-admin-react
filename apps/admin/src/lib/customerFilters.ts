import type { Customer } from '@oms/shared/types/customer'
import { matchesCustomer } from '@/lib/customers'
import { ALL_MARKETS } from '@/lib/shipments'
import type { CustomerFilterState } from '@/types/customer'

// `lib/shipments` нь `lib/customers`-оос хамаардаг тул import тойрог үүсгэхгүйн тулд тусдаа файлд байна.

export const INITIAL_CUSTOMER_FILTERS: CustomerFilterState = { search: '', market: ALL_MARKETS }

export function filterCustomers(customers: Customer[], { search, market }: CustomerFilterState): Customer[] {
  const query = search.trim().toLowerCase()
  return customers.filter(
    (c) => (market === ALL_MARKETS || c.market === market) && (!query || matchesCustomer(c, query)),
  )
}
