import { Trash2 } from 'lucide-react'
import { formatMNT } from '@oms/shared/lib/format'
import { MAX_ITEM_QUANTITY, MIN_ITEM_QUANTITY } from '@oms/shared/lib/orders'
import type { OrderLine } from '@oms/shared/types/order'
import { Badge } from '@oms/ui/atoms/Badge'
import { IconButton } from '@oms/ui/atoms/IconButton'
import { Price } from '@oms/ui/atoms/Price'
import { Thumbnail } from '@oms/ui/atoms/Thumbnail'
import { QuantityStepper } from '@oms/ui/molecules/QuantityStepper'
import { ORDER_ITEMS_TEXT } from '@/lib/orderMessages'

export interface OrderItemCardProps {
  line: OrderLine
  /** Захиалах боломжгүй (дууссан) */
  outOfStock: boolean
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
  className?: string
}

export function OrderItemCard({ line, outOfStock, onQuantityChange, onRemove, className = '' }: OrderItemCardProps) {
  const { name, boxPrice, quantity, unitsPerBox, imageUrl } = line

  return (
    <article
      className={`flex flex-col gap-3 rounded-xl border bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        outOfStock ? 'border-amber-400' : 'border-slate-200'
      } ${className}`}
    >
      <div className="flex items-start gap-3">
        <Thumbnail src={imageUrl} alt={name} dimmed={outOfStock} className="size-14" />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
          <h3 className="text-[15px] leading-5 font-semibold text-balance text-slate-900">{name}</h3>
          <p className="text-xs text-slate-500 tabular-nums">
            {formatMNT(boxPrice)} / {ORDER_ITEMS_TEXT.boxUnit}
            {unitsPerBox !== undefined && ` (${unitsPerBox} ${ORDER_ITEMS_TEXT.pieceUnit})`}
          </p>
          {outOfStock && <Badge variant="warning">{ORDER_ITEMS_TEXT.outOfStock}</Badge>}
        </div>
        <IconButton icon={Trash2} label={`${name} ${ORDER_ITEMS_TEXT.remove}`} variant="danger" onClick={onRemove} />
      </div>

      {!outOfStock && (
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-2">
          <QuantityStepper
            value={quantity}
            onChange={onQuantityChange}
            label={`${name} ${ORDER_ITEMS_TEXT.quantity}`}
            decreaseLabel={`${name} ${ORDER_ITEMS_TEXT.decrease}`}
            increaseLabel={`${name} ${ORDER_ITEMS_TEXT.increase}`}
            min={MIN_ITEM_QUANTITY}
            max={MAX_ITEM_QUANTITY}
          />
          <div className="flex flex-col items-end">
            <span className="text-[11px] leading-[14px] font-medium text-slate-500">{ORDER_ITEMS_TEXT.subtotal}</span>
            <Price amount={boxPrice * quantity} />
          </div>
        </div>
      )}
    </article>
  )
}
