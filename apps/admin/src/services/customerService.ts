import type { Customer } from '@oms/shared/types/customer'
import {
  mockCreateCustomer,
  mockFetchCustomer,
  mockFetchCustomers,
  mockUpdateCustomer,
} from '@/services/mock/customers.mock'
import type { CustomerInput } from '@/types/customer'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.

export function getCustomers(): Promise<Customer[]> {
  return mockFetchCustomers() // → GET /customers
}

export function getCustomer(id: string): Promise<Customer> {
  return mockFetchCustomer(id) // → GET /customers/:id
}

/** Утас давхардвал `PhoneTakenError`. */
export function createCustomer(input: CustomerInput): Promise<Customer> {
  return mockCreateCustomer(input) // → POST /customers
}

/** Утас давхардвал `PhoneTakenError`. */
export function updateCustomer(id: string, input: CustomerInput): Promise<Customer> {
  return mockUpdateCustomer(id, input) // → PUT /customers/:id
}
