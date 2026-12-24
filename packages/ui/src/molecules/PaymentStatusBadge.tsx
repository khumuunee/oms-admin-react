import { PAYMENT_STATUS_LABELS } from '@oms/shared/lib/payments'
import type { PaymentStatus } from '@oms/shared/types/payment'
import { Badge, type BadgeVariant } from '../atoms/Badge'

export interface PaymentStatusBadgeProps {
  status: PaymentStatus
  className?: string
}

const statusVariants: Record<PaymentStatus, BadgeVariant> = {
  new: 'warning',
  paid: 'success',
  returned: 'danger',
}

export function PaymentStatusBadge({ status, className }: PaymentStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} className={className}>
      {PAYMENT_STATUS_LABELS[status]}
    </Badge>
  )
}
