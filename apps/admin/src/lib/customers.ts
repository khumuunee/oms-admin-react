import { toDigits } from '@oms/shared/lib/format'
import { toLocalPhone } from '@oms/shared/lib/phone'
import type { Customer } from '@oms/shared/types/customer'
import type { CustomerInput } from '@/types/customer'

/** "Нарантуул 1 - 320А" */
export function getCustomerLabel({ market, stall }: Pick<Customer, 'market' | 'stall'>): string {
  return `${market} - ${stall}`
}

/** Утасны дугаараар хайна (зураас/зайтай ч, үгүй ч). Утас шиг биш хайлтад `false`. */
export function matchesPhone(phone: string, query: string): boolean {
  return /^\+?[\d\s-]+$/.test(query) && toDigits(phone).includes(toDigits(query))
}

/** Зах, лангуу, нэр нь бүрэн эсэх (захиалгад сонгогдох боломжтой). */
export function isCustomerComplete({ market, stall, contactName }: Customer): boolean {
  return market !== '' && stall !== '' && contactName !== ''
}

/** Лангуу, нэр, утсаар хайна. `query` нь жижиг үсгээр, trim хийгдсэн байна. */
export function matchesCustomer(customer: Customer, query: string): boolean {
  const phones = [customer.phone, customer.extraPhone ?? '']
  const text = [getCustomerLabel(customer), customer.contactName, ...phones].join('\n').toLowerCase()
  return text.includes(query) || phones.some((phone) => matchesPhone(phone, query))
}

export const EMPTY_CUSTOMER_INPUT: CustomerInput = { phone: '', extraPhone: '', market: '', stall: '', contactName: '' }

export function customerToInput({ phone, extraPhone = '', market, stall, contactName }: Customer): CustomerInput {
  return { phone: toLocalPhone(phone), extraPhone: toLocalPhone(extraPhone), market, stall, contactName }
}

export const CUSTOMERS_TAB_PARAM = 'tab'
export const customerListPath = `/customers?${CUSTOMERS_TAB_PARAM}=list`
export const customerCreatePath = '/customers/new'
export const customerDetailPath = (id: string) => `/customers/${id}`
