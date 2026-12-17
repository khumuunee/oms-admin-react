import { Button } from '@/components/atoms/Button'
import { Price } from '@/components/atoms/Price'
import { StickyActionBar } from '@/components/organisms/StickyActionBar'
import { ORDER_ITEMS_TEXT } from '@/lib/orderMessages'

export interface OrderSummaryBarProps {
  typeCount: number
  boxCount: number
  total: number
  submitLabel: string
  onSubmit: () => void
  disabled?: boolean
  className?: string
}

/** Доод тогтмол мөр: нийт тоо, дүн ба захиалга үүсгэх товч. */
export function OrderSummaryBar({
  typeCount,
  boxCount,
  total,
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
            {typeCount} {ORDER_ITEMS_TEXT.typesUnit} • {boxCount} {ORDER_ITEMS_TEXT.boxUnit}
          </span>
          <Price
            amount={total}
            className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900"
          />
        </div>
        <Button onClick={onSubmit} disabled={disabled} className="min-h-11 px-4 disabled:opacity-60">
          {submitLabel}
        </Button>
      </div>
    </StickyActionBar>
  )
}
