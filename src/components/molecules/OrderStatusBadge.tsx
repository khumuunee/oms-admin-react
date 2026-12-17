import { Badge, type BadgeVariant } from '@/components/atoms/Badge'
import { ORDER_STATUS_LABELS } from '@/lib/orders'
import type { OrderStatus } from '@/types/order'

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
