import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { OrderLine } from '@oms/shared/types/order'
import { Button } from '@oms/ui/atoms/Button'
import { Price } from '@oms/ui/atoms/Price'
import { StickyActionBar } from '@oms/ui/organisms/StickyActionBar'
import { CART_TEXT } from '@/lib/cartMessages'

export interface CartSummaryBarProps {
  lines: OrderLine[]
  onSubmit: () => void
  isSubmitting: boolean
  disabled: boolean
}

/** Доод тогтмол мөр: нийт тоо, дүн ба "Захиалах" товч. */
export function CartSummaryBar({ lines, onSubmit, isSubmitting, disabled }: CartSummaryBarProps) {
  return (
    <StickyActionBar>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="text-xs text-slate-500 tabular-nums">
            {lines.length} {CART_TEXT.typesUnit} • {countOrderBoxes(lines)} {CART_TEXT.boxUnit}
          </span>
          <Price
            amount={calcOrderTotal(lines)}
            className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900"
          />
        </div>
        <Button onClick={onSubmit} disabled={disabled || isSubmitting} className="min-h-11 px-6 disabled:opacity-60">
          {isSubmitting ? CART_TEXT.submitting : CART_TEXT.submit}
        </Button>
      </div>
    </StickyActionBar>
  )
}
