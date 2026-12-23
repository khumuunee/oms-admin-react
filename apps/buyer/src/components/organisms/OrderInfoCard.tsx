import { formatDateTime } from '@oms/shared/lib/format'
import { cardClasses } from '@oms/ui/lib/styles'
import { OrderPaymentBadge } from '@oms/ui/molecules/OrderPaymentBadge'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { SummaryRow } from '@oms/ui/molecules/SummaryRow'
import { ORDER_DETAIL_TEXT } from '@/lib/orderMessages'
import type { MyOrder } from '@/types/order'

export interface OrderInfoCardProps {
  order: MyOrder
}

/** Захиалгын дугаар, огноо, төлөв, тэмдэглэл. */
export function OrderInfoCard({ order: { code, createdAt, status, paymentStatus, note } }: OrderInfoCardProps) {
  return (
    <section aria-label={ORDER_DETAIL_TEXT.summaryLabel} className={`${cardClasses} flex flex-col gap-3`}>
      <SummaryRow label={ORDER_DETAIL_TEXT.code} value={`#${code}`} />
      <SummaryRow label={ORDER_DETAIL_TEXT.createdAt} value={formatDateTime(createdAt)} />
      <SummaryRow label={ORDER_DETAIL_TEXT.status} value={<OrderStatusBadge status={status} />} />
      <SummaryRow label={ORDER_DETAIL_TEXT.payment} value={<OrderPaymentBadge status={paymentStatus} />} />
      {note && (
        <div className="flex flex-col gap-1 border-t border-slate-200 pt-3">
          <span className="text-xs text-slate-500">{ORDER_DETAIL_TEXT.note}</span>
          <p className="text-sm break-words text-slate-900">{note}</p>
        </div>
      )}
    </section>
  )
}
