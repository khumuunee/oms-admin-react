import { toDigits } from '@oms/shared/lib/format'
import { toLocalPhone } from '@oms/shared/lib/phone'
import type { Customer, CustomerInput } from '@oms/shared/types/customer'

/** "Нарантуул 1 - 320А" */
export function getCustomerLabel({ market, stall }: Pick<Customer, 'market' | 'stall'>): string {
  return `${market} - ${stall}`
}

/** Утасны дугаараар хайна (зураас/зайтай ч, үгүй ч). Утас шиг биш хайлтад `false`. */
export function matchesPhone(phone: string, query: string): boolean {
  return /^\+?[\d\s-]+$/.test(query) && toDigits(phone).includes(toDigits(query))
}

/** Зах, лангуу, нэр нь бүрэн эсэх (захиалгад сонгогдох боломжтой). */
export function isCustomerComplete({ market, stall, contactName }: Pick<Customer, 'market' | 'stall' | 'contactName'>): boolean {
  return market !== '' && stall !== '' && contactName !== ''
}

/** Лангуу, нэр, утсаар хайна. `query` нь жижиг үсгээр, trim хийгдсэн байна. */
export function matchesCustomer(customer: Omit<Customer, 'id'>, query: string): boolean {
  const phones = [customer.phone, customer.extraPhone ?? '']
  const text = [getCustomerLabel(customer), customer.contactName, ...phones].join('\n').toLowerCase()
  return text.includes(query) || phones.some((phone) => matchesPhone(phone, query))
}

export function customerToInput({ phone, extraPhone = '', market, stall, contactName }: Omit<Customer, 'id'>): CustomerInput {
  return { phone: toLocalPhone(phone), extraPhone: toLocalPhone(extraPhone), market, stall, contactName }
}

export const CUSTOMERS_TAB_PARAM = 'tab'
export const customerListPath = `/customers?${CUSTOMERS_TAB_PARAM}=list`
export const customerCreatePath = '/customers/new'
export const customerDetailPath = (id: string) => `/customers/${id}`
