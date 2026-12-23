import { useMemo, useState } from 'react'
import { filterCustomers, INITIAL_CUSTOMER_FILTERS } from '@/lib/customerFilters'
import type { Customer, CustomerFilterState } from '@/types/customer'

export function useCustomerFilters(customers: Customer[]) {
  const [filters, setFilters] = useState<CustomerFilterState>(INITIAL_CUSTOMER_FILTERS)

  const updateFilter = <K extends keyof CustomerFilterState>(key: K, value: CustomerFilterState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const filtered = useMemo(() => filterCustomers(customers, filters), [customers, filters])

  return { filters, updateFilter, filtered }
}
