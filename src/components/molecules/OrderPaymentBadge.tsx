import { Badge, type BadgeVariant } from '@/components/atoms/Badge'
import { ORDER_PAYMENT_LABELS } from '@/lib/orders'
import type { OrderPaymentStatus } from '@/types/order'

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
