import type { PaymentStatus } from '../types/payment'

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  new: 'Шинэ',
  paid: 'Төлөгдсөн',
  returned: 'Буцаагдсан',
}
