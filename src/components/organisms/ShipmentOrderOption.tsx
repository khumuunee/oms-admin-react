import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Checkbox } from '@/components/atoms/Checkbox'
import { Price } from '@/components/atoms/Price'
import { SHIPMENT_ORDER_TEXT } from '@/lib/shipmentMessages'
import { calcOrderTotal, countOrderBoxes } from '@/lib/orders'
import type { Order } from '@/types/order'

export interface ShipmentOrderOptionProps {
  order: Order
  selected: boolean
  onToggle: (id: string) => void
  onEdit: (order: Order) => void
  /** Сонголт түгжигдэж, "Засах" товч нуугдана (хүргэгдсэн ачилт). */
  readOnly?: boolean
  className?: string
}

/** Ачилтанд оруулах эсэхийг сонгох захиалгын карт. */
export function ShipmentOrderOption({
  order,
  selected,
  onToggle,
  onEdit,
  readOnly = false,
  className = '',
}: ShipmentOrderOptionProps) {
  const { id, code, customer, items } = order
  const { stall, contactName, phone } = customer
  const inputId = `shipment-order-${id}`

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 ease-out ${
        selected ? 'border-blue-600' : 'border-slate-200'
      } ${className}`}
    >
      <Checkbox id={inputId} checked={selected} onChange={() => onToggle(id)} disabled={readOnly} className="mt-0.5 disabled:cursor-not-allowed" />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <label htmlFor={inputId} className="flex cursor-pointer flex-col gap-1">
          <span className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{code}</span>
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
          {!readOnly && (
            <Button variant="soft" size="sm" onClick={() => onEdit(order)}>
              {SHIPMENT_ORDER_TEXT.edit}
              <ChevronRight size={14} aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
