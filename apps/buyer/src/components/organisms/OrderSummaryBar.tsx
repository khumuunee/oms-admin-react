import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { OrderLine } from '@oms/shared/types/order'
import { Button } from '@oms/ui/atoms/Button'
import { Price } from '@oms/ui/atoms/Price'
import { StickyActionBar } from '@oms/ui/organisms/StickyActionBar'
import { ORDER_ITEMS_TEXT } from '@/lib/orderMessages'

export interface OrderSummaryBarProps {
  lines: OrderLine[]
  onSubmit: () => void
  submitLabel: string
  disabled: boolean
}

/** Доод тогтмол мөр: нийт тоо, дүн ба илгээх товч. */
export function OrderSummaryBar({ lines, onSubmit, submitLabel, disabled }: OrderSummaryBarProps) {
  return (
    <StickyActionBar>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="text-xs text-slate-500 tabular-nums">
            {lines.length} {ORDER_ITEMS_TEXT.typesUnit} • {countOrderBoxes(lines)} {ORDER_ITEMS_TEXT.boxUnit}
          </span>
          <Price
            amount={calcOrderTotal(lines)}
            className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900"
          />
        </div>
        <Button onClick={onSubmit} disabled={disabled} className="min-h-11 px-6 disabled:opacity-60">
          {submitLabel}
        </Button>
      </div>
    </StickyActionBar>
  )
}
