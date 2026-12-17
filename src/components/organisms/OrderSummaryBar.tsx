import { Button } from '@/components/atoms/Button'
import { Price } from '@/components/atoms/Price'
import { StickyActionBar } from '@/components/organisms/StickyActionBar'
import { ORDER_ITEMS_TEXT } from '@/lib/orderMessages'
import { calcOrderTotal, countOrderBoxes } from '@/lib/orders'
import type { OrderLine } from '@/types/order'

export interface OrderSummaryBarProps {
  lines: Pick<OrderLine, 'boxPrice' | 'quantity'>[]
  submitLabel: string
  /** Өгөхгүй бол товч харагдахгүй (зөвхөн харах горим). */
  onSubmit?: () => void
  disabled?: boolean
  className?: string
}

/** Доод тогтмол мөр: нийт тоо, дүн ба хадгалах товч. */
export function OrderSummaryBar({
  lines,
  submitLabel,
  onSubmit,
  disabled = false,
  className,
}: OrderSummaryBarProps) {
  return (
    <StickyActionBar className={className}>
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
        {onSubmit && (
          <Button onClick={onSubmit} disabled={disabled} className="min-h-11 px-4 disabled:opacity-60">
            {submitLabel}
          </Button>
        )}
      </div>
    </StickyActionBar>
  )
}
