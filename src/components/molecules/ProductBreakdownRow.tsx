import { Badge } from '@/components/atoms/Badge'
import { Price } from '@/components/atoms/Price'
import { SHIPMENT_ORDER_TEXT } from '@/lib/shipmentMessages'
import type { ShipmentProductTotal } from '@/types/shipment'

export interface ProductBreakdownRowProps {
  product: ShipmentProductTotal
  /** Захиалсан лангуунуудыг харуулах эсэх */
  showStalls?: boolean
  className?: string
}

/** "Бараагаар" харагдацын мөр: бараа, ангилал, лангуунууд, нийт хайрцаг ба дүн. */
export function ProductBreakdownRow({ product, showStalls = true, className = '' }: ProductBreakdownRowProps) {
  const { name, category, stalls, boxes, amount } = product

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[15px] leading-snug font-semibold text-slate-900">{name}</span>
        <span className="text-xs text-slate-500">
          {category}
          {showStalls && ` • ${SHIPMENT_ORDER_TEXT.stallsLabel}: ${stalls.join(', ')}`}
        </span>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <Badge variant="primary">
          {boxes} {SHIPMENT_ORDER_TEXT.boxesUnit}
        </Badge>
        <Price amount={amount} className="text-xs text-slate-500" />
      </div>
    </div>
  )
}
