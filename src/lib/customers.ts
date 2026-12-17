import type { Customer } from '@/types/customer'

/** "Нарантуул 1 - 320А" */
export function getCustomerLabel({ market, stall }: Pick<Customer, 'market' | 'stall'>): string {
  return `${market} - ${stall}`
}
