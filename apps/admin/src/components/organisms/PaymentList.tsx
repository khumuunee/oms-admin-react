import { Wallet } from 'lucide-react'
import type { EmptyStateContent } from '@oms/shared/types/common'
import type { Payment } from '@oms/shared/types/payment'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { PaymentCard } from '@/components/organisms/PaymentCard'
import { PAYMENT_CARD_TEXT } from '@/lib/paymentMessages'

export interface PaymentListProps {
  payments: Payment[]
  getDetailPath: (payment: Payment) => string
  emptyContent: EmptyStateContent
  /** Scroll хийж очоод тодруулах хүсэлтийн id */
  highlightId?: string
  onHighlightEnd?: () => void
  className?: string
}

export function PaymentList({
  payments,
  getDetailPath,
  emptyContent,
  highlightId,
  onHighlightEnd,
  className = 'grid grid-cols-1 gap-3',
}: PaymentListProps) {
  if (payments.length === 0) {
    return <EmptyState icon={Wallet} title={emptyContent.title} description={emptyContent.description} />
  }

  return (
    <section aria-label={PAYMENT_CARD_TEXT.listLabel} className={className}>
      {payments.map((payment) => (
        <PaymentCard
          key={payment.id}
          payment={payment}
          detailTo={getDetailPath(payment)}
          isHighlighted={payment.id === highlightId}
          onHighlightEnd={onHighlightEnd}
        />
      ))}
    </section>
  )
}
