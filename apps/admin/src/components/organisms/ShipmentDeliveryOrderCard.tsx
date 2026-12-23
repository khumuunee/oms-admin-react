import { ChevronRight } from 'lucide-react'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Order } from '@oms/shared/types/order'
import { Button } from '@oms/ui/atoms/Button'
import { Price } from '@oms/ui/atoms/Price'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { PrintSlipButton } from '@/components/molecules/PrintSlipButton'
import { SHIPMENT_DELIVERY_TEXT as T, SHIPMENT_ORDER_TEXT } from '@/lib/shipmentMessages'

export interface ShipmentDeliveryOrderCardProps {
  order: Order
  onOpen: (order: Order) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
  className?: string
}

/** Ачилтад багтсан захиалгын карт: төлөв, лангуу, дүн, "Дэлгэрэнгүй" товч. */
export function ShipmentDeliveryOrderCard({
  order,
  onOpen,
  onPrint,
  isHighlighted = false,
  onHighlightEnd,
  className = '',
}: ShipmentDeliveryOrderCardProps) {
  const ref = useHighlightScroll<HTMLElement>(isHighlighted)
  const { code, status, customer, items } = order

  return (
    <article
      ref={ref}
      onAnimationEnd={onHighlightEnd}
      className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isHighlighted ? 'animate-card-highlight' : ''
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{code}</span>
          <OrderStatusBadge status={status} />
        </div>
        <Price amount={calcOrderTotal(items)} className="shrink-0 text-[15px] leading-5 font-semibold text-slate-900" />
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="text-[15px] leading-snug font-semibold text-slate-900">
          {customer.stall} {SHIPMENT_ORDER_TEXT.stallSuffix}
        </h3>
        <p className="text-xs text-slate-500 tabular-nums">
          {customer.contactName} • {customer.phone}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-1">
        <span className="text-xs text-slate-500 tabular-nums">
          {countOrderBoxes(items)} {T.boxesUnit} • {items.length} {T.typesUnit}
        </span>
        <div className="flex shrink-0 items-center gap-1">
          <PrintSlipButton onClick={() => onPrint(order)} />
          <Button variant="soft" size="sm" onClick={() => onOpen(order)} className="h-8">
            {T.details}
            <ChevronRight size={14} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  )
}
