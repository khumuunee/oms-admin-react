import type { Customer } from '@/types/customer'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
import { mockFetchCustomers } from '@/services/mock/customers.mock'

export function getCustomers(): Promise<Customer[]> {
  return mockFetchCustomers() // → GET /customers
}
