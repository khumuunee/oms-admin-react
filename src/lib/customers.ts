import { toDigits } from '@/lib/format'
import type { Customer } from '@/types/customer'

/** "Нарантуул 1 - 320А" */
export function getCustomerLabel({ market, stall }: Pick<Customer, 'market' | 'stall'>): string {
  return `${market} - ${stall}`
}

/** Утасны дугаараар хайна (зураас/зайтай ч, үгүй ч). Утас шиг биш хайлтад `false`. */
export function matchesPhone(phone: string, query: string): boolean {
  return /^\+?[\d\s-]+$/.test(query) && toDigits(phone).includes(toDigits(query))
}
