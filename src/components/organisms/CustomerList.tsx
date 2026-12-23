import { Users } from 'lucide-react'
import { EmptyState } from '@/components/molecules/EmptyState'
import { CustomerCard } from '@/components/organisms/CustomerCard'
import { CUSTOMER_CARD_TEXT } from '@/lib/customerMessages'
import type { EmptyStateContent } from '@/types/common'
import type { Customer } from '@/types/customer'

export interface CustomerListProps {
  customers: Customer[]
  getEditPath: (customer: Customer) => string
  emptyContent: EmptyStateContent
  /** Scroll хийж очоод тодруулах харилцагчийн id */
  highlightId?: string
  onHighlightEnd?: () => void
  className?: string
}

export function CustomerList({
  customers,
  getEditPath,
  emptyContent,
  highlightId,
  onHighlightEnd,
  className = 'grid grid-cols-1 gap-3',
}: CustomerListProps) {
  if (customers.length === 0) {
    return <EmptyState icon={Users} title={emptyContent.title} description={emptyContent.description} />
  }

  return (
    <section aria-label={CUSTOMER_CARD_TEXT.listLabel} className={className}>
      {customers.map((customer) => (
        <CustomerCard
          key={customer.id}
          customer={customer}
          editTo={getEditPath(customer)}
          isHighlighted={customer.id === highlightId}
          onHighlightEnd={onHighlightEnd}
        />
      ))}
    </section>
  )
}
