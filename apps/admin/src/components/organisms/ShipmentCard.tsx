import { Link } from 'react-router-dom'
import { formatDateTime } from '@oms/shared/lib/format'
import { Price } from '@oms/ui/atoms/Price'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { buttonClasses } from '@oms/ui/lib/styles'
import { ShipmentStatusBadge } from '@/components/molecules/ShipmentStatusBadge'
import { SHIPMENT_CARD_TEXT } from '@/lib/shipmentMessages'
import type { Shipment } from '@/types/shipment'

export interface ShipmentCardProps {
  shipment: Shipment
  deliveryTo: string
  detailTo: string
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
  className?: string
}

const actionClasses = 'w-full font-medium'

export function ShipmentCard({
  shipment,
  deliveryTo,
  detailTo,
  isHighlighted = false,
  onHighlightEnd,
  className = '',
}: ShipmentCardProps) {
  const ref = useHighlightScroll<HTMLElement>(isHighlighted)
  const { code, createdAt, market, status, orderCount, productTypeCount, boxCount, totalAmount } = shipment

  return (
    <article
      ref={ref}
      onAnimationEnd={onHighlightEnd}
      className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isHighlighted ? 'animate-card-highlight' : ''
      } ${className}`}
    >
      <header className="flex items-center justify-between gap-2 text-xs tabular-nums">
        <span className="font-mono font-medium text-slate-500">#{code}</span>
        <time dateTime={createdAt} className="shrink-0 text-slate-500">
          {formatDateTime(createdAt)}
        </time>
      </header>

      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="min-w-0 truncate text-[15px] leading-snug font-semibold text-slate-900">{market}</h2>
          <ShipmentStatusBadge status={status} />
        </div>
        <p className="text-xs text-slate-500 tabular-nums">
          {orderCount} {SHIPMENT_CARD_TEXT.ordersUnit} • {productTypeCount} {SHIPMENT_CARD_TEXT.typesUnit}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <span className="text-xs text-slate-500 tabular-nums">
          {boxCount} {SHIPMENT_CARD_TEXT.boxesUnit}
        </span>
        <Price amount={totalAmount} />
      </div>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <Link to={deliveryTo} className={`${buttonClasses('outline')} ${actionClasses}`}>
          {SHIPMENT_CARD_TEXT.delivery}
        </Link>
        <Link to={detailTo} className={`${buttonClasses('tonal')} ${actionClasses}`}>
          {SHIPMENT_CARD_TEXT.details}
        </Link>
      </div>
    </article>
  )
}
