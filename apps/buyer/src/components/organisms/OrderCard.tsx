import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDateTime } from '@oms/shared/lib/format'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { buttonClasses } from '@oms/ui/lib/styles'
import { LabeledTotal } from '@oms/ui/molecules/LabeledTotal'
import { OrderPaymentBadge } from '@oms/ui/molecules/OrderPaymentBadge'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { ORDER_CARD_TEXT } from '@/lib/orderMessages'
import { isEditable } from '@/lib/orders'
import type { MyOrder } from '@/types/order'

export interface OrderCardProps {
  order: MyOrder
  detailTo: string
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
  className?: string
}

export function OrderCard({ order, detailTo, isHighlighted = false, onHighlightEnd, className = '' }: OrderCardProps) {
  const { code, createdAt, status, paymentStatus, items } = order
  const detailLabel = isEditable(order) ? ORDER_CARD_TEXT.edit : ORDER_CARD_TEXT.details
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
        <div className="flex min-w-0 flex-col gap-1 tabular-nums">
          <h2 className="font-mono text-sm font-medium text-slate-900">#{code}</h2>
          <time dateTime={createdAt} className="text-xs text-slate-500">
            {formatDateTime(createdAt)}
          </time>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <OrderStatusBadge status={status} />
          <OrderPaymentBadge status={paymentStatus} />
        </div>
      </header>

      <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-100 p-2 text-[11px] leading-[14px] font-medium">
        <span className="min-w-0 truncate text-slate-700">{items.map((i) => i.name).join(', ')}</span>
        <span className="shrink-0 text-slate-900 tabular-nums">
          {items.length} {ORDER_CARD_TEXT.typesUnit} • {countOrderBoxes(items)} {ORDER_CARD_TEXT.boxesUnit}
        </span>
      </div>

      <footer className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <LabeledTotal label={ORDER_CARD_TEXT.total} amount={calcOrderTotal(items)} />
        <Link to={detailTo} aria-label={`#${code} ${detailLabel}`} className={buttonClasses('tonal')}>
          {detailLabel}
          <ChevronRight size={16} aria-hidden="true" />
        </Link>
      </footer>
    </article>
  )
}
