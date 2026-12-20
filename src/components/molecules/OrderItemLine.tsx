import { Price } from '@/components/atoms/Price'
import { SHIPMENT_ORDER_DIALOG_TEXT } from '@/lib/shipmentMessages'
import type { ShipmentOrderItem } from '@/types/shipment'

export interface OrderItemLineProps {
  item: ShipmentOrderItem
  className?: string
}

/** Захиалгын дэлгэрэнгүй цонхны барааны мөр. */
export function OrderItemLine({ item, className = '' }: OrderItemLineProps) {
  const { name, category, boxes, amount } = item

  return (
    <div className={`flex items-center justify-between gap-2 rounded-lg bg-slate-100 p-2 ${className}`}>
      <div className="flex min-w-0 flex-col">
        <span className="text-[15px] leading-snug font-semibold text-slate-900">{name}</span>
        <span className="text-xs text-slate-700">{category}</span>
      </div>
      <div className="flex shrink-0 flex-col items-end">
        <span className="text-xs font-medium text-blue-600 tabular-nums">
          {boxes} {SHIPMENT_ORDER_DIALOG_TEXT.boxesUnit}
        </span>
        <Price amount={amount} className="text-xs text-slate-700" />
      </div>
    </div>
  )
}
