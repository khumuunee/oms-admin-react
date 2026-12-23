import { formatDateTime } from '@oms/shared/lib/format'
import type { Payment } from '@oms/shared/types/payment'
import { Price } from '@oms/ui/atoms/Price'
import { cardClasses } from '@oms/ui/lib/styles'
import { SummaryRow } from '@oms/ui/molecules/SummaryRow'
import { ContactInfo } from '@/components/molecules/ContactInfo'
import { PaymentStatusBadge } from '@/components/molecules/PaymentStatusBadge'
import { getCustomerLabel } from '@/lib/customers'
import { PAYMENT_DETAIL_TEXT as T } from '@/lib/paymentMessages'

export interface PaymentSummaryCardProps {
  payment: Payment
  className?: string
}

/** Төлбөрийн дэлгэрэнгүйн дээд карт: харилцагч, төлөв, нийт дүн, буцаасан шалтгаан. */
export function PaymentSummaryCard({ payment, className = '' }: PaymentSummaryCardProps) {
  const { code, createdAt, status, customer, orders, totalAmount, returnReason, resolvedAt } = payment

  return (
    <section aria-label={T.summaryLabel} className={`${cardClasses} flex flex-col gap-3 ${className}`}>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{code}</span>
          <PaymentStatusBadge status={status} />
        </div>
        <h2 className="font-headline text-lg leading-snug font-bold text-slate-900">{getCustomerLabel(customer)}</h2>
      </div>

      <ContactInfo name={customer.contactName} phone={customer.phone} />

      {returnReason && (
        <div className="flex flex-col gap-1 rounded-lg bg-red-50 p-2 text-red-800">
          <span className="text-xs font-medium">{T.returnReason}</span>
          <p className="text-sm break-words">{returnReason}</p>
        </div>
      )}

      <div className="flex flex-col gap-2 border-t border-slate-200 pt-3">
        <SummaryRow label={T.createdAt} value={formatDateTime(createdAt)} />
        {resolvedAt && (
          <SummaryRow label={status === 'returned' ? T.returnedAt : T.approvedAt} value={formatDateTime(resolvedAt)} />
        )}
        <SummaryRow label={T.orderCount} value={orders.length} />
        <SummaryRow
          label={T.total}
          value={<Price amount={totalAmount} className="text-base leading-[22px] font-semibold text-blue-600" />}
        />
      </div>
    </section>
  )
}
