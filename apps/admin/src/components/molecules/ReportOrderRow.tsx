import { formatDateTime } from '@oms/shared/lib/format'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Order } from '@oms/shared/types/order'
import { Price } from '@oms/ui/atoms/Price'
import { OrderPaymentBadge } from '@oms/ui/molecules/OrderPaymentBadge'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { PrintSlipButton } from '@/components/molecules/PrintSlipButton'
import { getCustomerLabel } from '@/lib/customers'
import { ORDER_REPORT_SUMMARY_TEXT as T } from '@/lib/reportMessages'

export interface ReportOrderRowProps {
  order: Order
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  className?: string
}

/** Тайлангийн захиалгын мөр (зөвхөн харах). */
export function ReportOrderRow({ order, onPrint, className = '' }: ReportOrderRowProps) {
  const { code, createdAt, status, paymentStatus, customer, items } = order

  return (
    <div className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1 pt-1 text-xs tabular-nums">
          <span className="font-mono font-medium text-slate-900">#{code}</span>
          <time dateTime={createdAt} className="text-slate-500">
            {formatDateTime(createdAt)}
          </time>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <OrderStatusBadge status={status} />
          <OrderPaymentBadge status={paymentStatus} />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[15px] leading-5 font-semibold text-slate-900">{getCustomerLabel(customer)}</span>
        <span className="text-xs text-slate-500">
          {customer.contactName} • {customer.phone}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <span className="text-xs text-slate-500 tabular-nums">
          {countOrderBoxes(items)} {T.boxesUnit} • {items.length} {T.typesUnit}
        </span>
        <div className="flex shrink-0 items-center gap-2">
          <Price amount={calcOrderTotal(items)} className="text-[15px] leading-5 font-semibold text-slate-900" />
          <PrintSlipButton onClick={() => onPrint(order)} />
        </div>
      </div>
    </div>
  )
}
