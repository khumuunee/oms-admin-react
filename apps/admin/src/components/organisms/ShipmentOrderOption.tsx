import { ChevronRight } from 'lucide-react'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Order } from '@oms/shared/types/order'
import { Button } from '@oms/ui/atoms/Button'
import { Checkbox } from '@oms/ui/atoms/Checkbox'
import { Price } from '@oms/ui/atoms/Price'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { PrintSlipButton } from '@/components/molecules/PrintSlipButton'
import { SHIPMENT_ORDER_TEXT } from '@/lib/shipmentMessages'

export interface ShipmentOrderOptionProps {
  order: Order
  selected: boolean
  onToggle: (id: string) => void
  onEdit: (order: Order) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  /**
   * Сонголт түгжигдэж, "Засах" товч нуугдана (хүргэгдсэн ачилт).
   * Хүлээлцсэн захиалгын сонголт үүнээс үл хамааран үргэлж түгжээтэй.
   */
  readOnly?: boolean
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
  className?: string
}

/** Ачилтанд оруулах эсэхийг сонгох захиалгын карт. */
export function ShipmentOrderOption({
  order,
  selected,
  onToggle,
  onEdit,
  onPrint,
  readOnly = false,
  isHighlighted = false,
  onHighlightEnd,
  className = '',
}: ShipmentOrderOptionProps) {
  const ref = useHighlightScroll<HTMLDivElement>(isHighlighted)
  const { id, code, status, customer, items } = order
  // Хүлээлцсэн захиалгыг ачилтаас хасах боломжгүй.
  const isHandedOver = status === 'handed-over'
  const { stall, contactName, phone } = customer
  const inputId = `shipment-order-${id}`

  return (
    <div
      ref={ref}
      onAnimationEnd={onHighlightEnd}
      className={`flex items-start gap-3 rounded-xl border bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 ease-out ${
        selected ? 'border-blue-600' : 'border-slate-200'
      } ${isHighlighted ? 'animate-card-highlight' : ''} ${className}`}
    >
      <Checkbox id={inputId} checked={selected} onChange={() => onToggle(id)} disabled={readOnly || isHandedOver} className="mt-0.5 disabled:cursor-not-allowed" />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <label htmlFor={inputId} className="flex cursor-pointer flex-col gap-1">
          <span className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2">
              <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{code}</span>
              {isHandedOver && <OrderStatusBadge status={status} />}
            </span>
            <Price amount={calcOrderTotal(items)} />
          </span>
          <span className="text-[15px] leading-snug font-semibold text-slate-900">
            {stall} {SHIPMENT_ORDER_TEXT.stallSuffix}
          </span>
          <span className="text-xs text-slate-500 tabular-nums">
            {contactName} • {phone}
          </span>
        </label>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-xs text-slate-500 tabular-nums">
            {countOrderBoxes(items)} {SHIPMENT_ORDER_TEXT.boxesUnit} • {items.length} {SHIPMENT_ORDER_TEXT.typesUnit}
          </span>
          <div className="flex shrink-0 items-center gap-1">
            <PrintSlipButton onClick={() => onPrint(order)} />
            {!readOnly && (
              <Button variant="soft" size="sm" onClick={() => onEdit(order)} className="h-8">
                {SHIPMENT_ORDER_TEXT.edit}
                <ChevronRight size={14} aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
