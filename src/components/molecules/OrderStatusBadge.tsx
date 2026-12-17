import { Badge, type BadgeVariant } from '@/components/atoms/Badge'
import { ORDER_STATUS_LABELS } from '@/lib/orders'
import type { OrderStatus } from '@/types/order'

export type OrderStatusBadgeAppearance = 'outlined' | 'soft'

export interface OrderStatusBadgeProps {
  status: OrderStatus
  /** `soft`: дэд хуудасны толгойд байх хүрээгүй, зөөлөн өнгөтэй хувилбар */
  appearance?: OrderStatusBadgeAppearance
  className?: string
}

const statusVariants: Record<OrderStatusBadgeAppearance, Record<OrderStatus, BadgeVariant>> = {
  outlined: { new: 'warning', confirmed: 'info', 'handed-over': 'success' },
  soft: { new: 'softInfo', confirmed: 'softSuccess', 'handed-over': 'count' },
}

export function OrderStatusBadge({ status, appearance = 'outlined', className }: OrderStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[appearance][status]} className={className}>
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  )
}
