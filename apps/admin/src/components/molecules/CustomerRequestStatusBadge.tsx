import { Badge, type BadgeVariant } from '@/components/atoms/Badge'
import { REQUEST_STATUS_LABELS } from '@/lib/customerRequests'
import type { CustomerRequestStatus } from '@/types/customerRequest'

export interface CustomerRequestStatusBadgeProps {
  status: CustomerRequestStatus
  className?: string
}

const statusVariants: Record<CustomerRequestStatus, BadgeVariant> = {
  new: 'warning',
  approved: 'success',
  returned: 'danger',
}

export function CustomerRequestStatusBadge({ status, className }: CustomerRequestStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} className={className}>
      {REQUEST_STATUS_LABELS[status]}
    </Badge>
  )
}
