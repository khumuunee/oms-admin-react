import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { OrderLine } from '@oms/shared/types/order'
import { Button } from '@oms/ui/atoms/Button'
import { Price } from '@oms/ui/atoms/Price'
import { StickyActionBar, type StickyActionBarPosition } from '@oms/ui/organisms/StickyActionBar'
import { ORDER_ITEMS_TEXT } from '@/lib/orderMessages'

export interface OrderSummaryBarProps {
  lines: Pick<OrderLine, 'boxPrice' | 'quantity'>[]
  submitLabel: string
  /** Өгөхгүй бол товч харагдахгүй (зөвхөн харах горим). */
  onSubmit?: () => void
  /** Дараагийн алхам (ж: "Баталгаажуулах"). Өгвөл товчнууд дүнгийн доор хоёр багана болно. */
  nextAction?: OrderSummaryAction
  disabled?: boolean
  /** Sheet дотор `sticky` дамжуулна. */
  position?: StickyActionBarPosition
  className?: string
}

export interface OrderSummaryAction {
  label: string
  onClick: () => void
}

/** Доод тогтмол мөр: нийт тоо, дүн ба хадгалах товч. */
export function OrderSummaryBar({
  lines,
  submitLabel,
  onSubmit,
  nextAction,
  disabled = false,
  position,
  className,
}: OrderSummaryBarProps) {
  const count = (
    <span className="text-xs text-slate-500 tabular-nums">
      {lines.length} {ORDER_ITEMS_TEXT.typesUnit} • {countOrderBoxes(lines)} {ORDER_ITEMS_TEXT.boxUnit}
    </span>
  )
  const total = (
    <Price
      amount={calcOrderTotal(lines)}
      className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900"
    />
  )

  if (nextAction) {
    return (
      <StickyActionBar position={position} className={className}>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            {count}
            {total}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              onClick={onSubmit}
              disabled={disabled}
              className="min-h-11 border border-slate-200 disabled:opacity-60"
            >
              {submitLabel}
            </Button>
            <Button onClick={nextAction.onClick} disabled={disabled} className="min-h-11 disabled:opacity-60">
              {nextAction.label}
            </Button>
          </div>
        </div>
      </StickyActionBar>
    )
  }

  return (
    <StickyActionBar position={position} className={className}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          {count}
          {total}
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
