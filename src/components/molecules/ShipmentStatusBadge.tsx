import { Badge, type BadgeVariant } from '@/components/atoms/Badge'
import { SHIPMENT_STATUS_LABELS } from '@/lib/shipments'
import type { ShipmentStatus } from '@/types/shipment'

export interface ShipmentStatusBadgeProps {
  status: ShipmentStatus
  className?: string
}

const statusVariants: Record<ShipmentStatus, BadgeVariant> = {
  new: 'warning',
  'in-progress': 'info',
  delivered: 'success',
}

export function ShipmentStatusBadge({ status, className }: ShipmentStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} className={className}>
      {SHIPMENT_STATUS_LABELS[status]}
    </Badge>
  )
}
