import { useMemo, useState } from 'react'
import { filterCustomerRequests, INITIAL_REQUEST_FILTERS } from '@/lib/customerRequests'
import type { CustomerRequest, CustomerRequestFilterState } from '@/types/customerRequest'

export function useCustomerRequestFilters(requests: CustomerRequest[]) {
  const [filters, setFilters] = useState<CustomerRequestFilterState>(INITIAL_REQUEST_FILTERS)

  const updateFilter = <K extends keyof CustomerRequestFilterState>(key: K, value: CustomerRequestFilterState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const filtered = useMemo(() => filterCustomerRequests(requests, filters), [requests, filters])

  return { filters, updateFilter, filtered }
}
