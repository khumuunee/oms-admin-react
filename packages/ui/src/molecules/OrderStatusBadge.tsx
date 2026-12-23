import { ORDER_STATUS_LABELS } from '@oms/shared/lib/orders'
import type { OrderStatus } from '@oms/shared/types/order'
import { Badge, type BadgeVariant } from '../atoms/Badge'

export interface OrderStatusBadgeProps {
  status: OrderStatus
  className?: string
}

const statusVariants: Record<OrderStatus, BadgeVariant> = {
  new: 'warning',
  confirmed: 'info',
  'handed-over': 'success',
}

export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} className={className}>
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  )
}
