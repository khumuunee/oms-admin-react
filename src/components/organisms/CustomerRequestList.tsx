import { Inbox } from 'lucide-react'
import { EmptyState } from '@/components/molecules/EmptyState'
import { CustomerRequestCard } from '@/components/organisms/CustomerRequestCard'
import { CUSTOMER_REQUEST_TEXT } from '@/lib/customerMessages'
import type { EmptyStateContent } from '@/types/common'
import type { CustomerRequest } from '@/types/customerRequest'

export interface CustomerRequestListProps {
  requests: CustomerRequest[]
  onApprove: (request: CustomerRequest) => void
  onReturn: (request: CustomerRequest) => void
  emptyContent: EmptyStateContent
  /** Баталж буй хүсэлтийн id */
  approvingId?: string
  disabled?: boolean
  className?: string
}

export function CustomerRequestList({
  requests,
  onApprove,
  onReturn,
  emptyContent,
  approvingId,
  disabled,
  className = 'grid grid-cols-1 gap-3',
}: CustomerRequestListProps) {
  if (requests.length === 0) {
    return <EmptyState icon={Inbox} title={emptyContent.title} description={emptyContent.description} />
  }

  return (
    <section aria-label={CUSTOMER_REQUEST_TEXT.listLabel} className={className}>
      {requests.map((request) => (
        <CustomerRequestCard
          key={request.id}
          request={request}
          onApprove={() => onApprove(request)}
          onReturn={() => onReturn(request)}
          isApproving={request.id === approvingId}
          disabled={disabled}
        />
      ))}
    </section>
  )
}
