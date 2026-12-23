import { formatDateTime } from '@oms/shared/lib/format'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Order, OrderStatus } from '@oms/shared/types/order'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { LabeledTotal } from '@oms/ui/molecules/LabeledTotal'
import { OrderPaymentBadge } from '@oms/ui/molecules/OrderPaymentBadge'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { OrderActions } from '@/components/molecules/OrderActions'
import { getCustomerLabel } from '@/lib/customers'
import { ORDER_CARD_TEXT } from '@/lib/orderMessages'

export interface OrderCardProps {
  order: Order
  detailTo: string
  onStatusChange: (id: string, status: OrderStatus) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  isUpdating?: boolean
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
  className?: string
}

export function OrderCard({
  order,
  detailTo,
  onStatusChange,
  onPrint,
  isUpdating = false,
  isHighlighted = false,
  onHighlightEnd,
  className = '',
}: OrderCardProps) {
  const { id, code, createdAt, status, paymentStatus, customer, items } = order
  const ref = useHighlightScroll<HTMLElement>(isHighlighted)

  return (
    <article
      ref={ref}
      onAnimationEnd={onHighlightEnd}
      className={`flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isHighlighted ? 'animate-card-highlight' : ''
      } ${className}`}
    >
      <header className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 pt-1 text-xs tabular-nums">
          <span className="font-mono font-medium text-slate-900">#{code}</span>
          <time dateTime={createdAt} className="text-slate-500">
            {formatDateTime(createdAt)}
          </time>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <OrderStatusBadge status={status} />
          <OrderPaymentBadge status={paymentStatus} />
        </div>
      </header>

      <div className="flex flex-col gap-1">
        <h2 className="text-[15px] leading-5 font-semibold text-balance text-slate-900">{getCustomerLabel(customer)}</h2>
        <p className="text-xs text-pretty text-slate-500">
          {customer.contactName} • {customer.phone}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-100 p-2 text-[11px] leading-[14px] font-medium">
        <span className="text-slate-700">
          {ORDER_CARD_TEXT.itemsLabel} ({items.length} {ORDER_CARD_TEXT.typesUnit})
        </span>
        <span className="text-slate-900 tabular-nums">
          {ORDER_CARD_TEXT.boxesPrefix} {countOrderBoxes(items)} {ORDER_CARD_TEXT.boxesUnit}
        </span>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-1">
        <LabeledTotal label={ORDER_CARD_TEXT.totalLabel} amount={calcOrderTotal(items)} />
        <OrderActions
          status={status}
          detailTo={detailTo}
          onStatusChange={(next) => onStatusChange(id, next)}
          onPrint={() => onPrint(order)}
          disabled={isUpdating}
        />
      </footer>
    </article>
  )
}
