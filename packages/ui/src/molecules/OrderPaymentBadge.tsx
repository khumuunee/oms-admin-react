import { ORDER_PAYMENT_LABELS } from '@oms/shared/lib/orders'
import type { OrderPaymentStatus } from '@oms/shared/types/order'
import { Badge, type BadgeVariant } from '../atoms/Badge'

export interface OrderPaymentBadgeProps {
  status: OrderPaymentStatus
  className?: string
}

const statusVariants: Record<OrderPaymentStatus, BadgeVariant> = {
  direct: 'muted',
  paid: 'success',
  credit: 'warning',
  'credit-closed': 'success',
}

export function OrderPaymentBadge({ status, className }: OrderPaymentBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} className={className}>
      {ORDER_PAYMENT_LABELS[status]}
    </Badge>
  )
}
