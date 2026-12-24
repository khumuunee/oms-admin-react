import type { CustomerRequestStatus } from '@oms/shared/types/customerRequest'
import { Badge, type BadgeVariant } from '@oms/ui/atoms/Badge'
import { REQUEST_STATUS_LABELS } from '@/lib/customerRequests'

export interface CustomerRequestStatusBadgeProps {
  status: CustomerRequestStatus
  className?: string
}

const statusVariants: Record<CustomerRequestStatus, BadgeVariant> = {
  new: 'warning',
  approved: 'success',
  returned: 'danger',
  expired: 'muted',
  cancelled: 'muted',
}

export function CustomerRequestStatusBadge({ status, className }: CustomerRequestStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} className={className}>
      {REQUEST_STATUS_LABELS[status]}
    </Badge>
  )
}
