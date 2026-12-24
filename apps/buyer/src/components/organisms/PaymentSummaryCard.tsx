import { formatDateTime } from '@oms/shared/lib/format'
import { Price } from '@oms/ui/atoms/Price'
import { cardClasses } from '@oms/ui/lib/styles'
import { PaymentStatusBadge } from '@oms/ui/molecules/PaymentStatusBadge'
import { SummaryRow } from '@oms/ui/molecules/SummaryRow'
import { PAYMENT_CARD_TEXT, PAYMENT_DETAIL_TEXT as T } from '@/lib/paymentMessages'
import type { MyPayment } from '@/types/payment'

export interface PaymentSummaryCardProps {
  payment: MyPayment
}

/** Хүсэлтийн төлөв, огноо, нийт дүн, буцаасан шалтгаан. */
export function PaymentSummaryCard({ payment }: PaymentSummaryCardProps) {
  const { code, createdAt, status, orders, totalAmount, returnReason, resolvedAt } = payment

  return (
    <section aria-label={T.summaryLabel} className={`${cardClasses} flex flex-col gap-3`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-mono text-sm font-medium text-slate-900 tabular-nums">#{code}</h2>
        <PaymentStatusBadge status={status} />
      </div>

      {returnReason && (
        <div className="flex flex-col gap-1 rounded-lg bg-red-50 p-2 text-red-800">
          <span className="text-xs font-medium">{PAYMENT_CARD_TEXT.returnReason}</span>
          <p className="text-sm break-words">{returnReason}</p>
          <p className="text-xs">{T.returnedHint}</p>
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
