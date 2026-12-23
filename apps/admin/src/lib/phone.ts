import { toDigits } from '@/lib/format'

export const PHONE_LENGTH = 8

/** "+976 9911-4820" → "99114820" */
export function toLocalPhone(value: string): string {
  const digits = toDigits(value)
  const local = digits.length === PHONE_LENGTH + 3 && digits.startsWith('976') ? digits.slice(3) : digits
  return local.slice(0, PHONE_LENGTH)
}

/** "99114820" → "9911-4820" */
export function formatPhone(phone: string): string {
  return phone.length > 4 ? `${phone.slice(0, 4)}-${phone.slice(4)}` : phone
}

/** "99114820" → "+976 9911-4820" */
export function toFullPhone(phone: string): string {
  return `+976 ${formatPhone(phone)}`
}
