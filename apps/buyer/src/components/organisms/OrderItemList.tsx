import { formatMNT } from '@oms/shared/lib/format'
import { calcOrderTotal } from '@oms/shared/lib/orders'
import type { OrderItem } from '@oms/shared/types/order'
import { Price } from '@oms/ui/atoms/Price'
import { cardClasses } from '@oms/ui/lib/styles'
import { SummaryRow } from '@oms/ui/molecules/SummaryRow'
import { ORDER_CARD_TEXT, ORDER_DETAIL_TEXT } from '@/lib/orderMessages'

export interface OrderItemListProps {
  items: OrderItem[]
}

/** Захиалгын бараанууд ба нийт дүн (зөвхөн харах). */
export function OrderItemList({ items }: OrderItemListProps) {
  return (
    <section className={`${cardClasses} flex flex-col gap-3`}>
      <h2 className="text-base leading-[22px] font-semibold text-slate-900">
        {ORDER_DETAIL_TEXT.items} ({items.length} {ORDER_CARD_TEXT.typesUnit})
      </h2>
      <ul className="flex flex-col gap-2">
        {items.map(({ productId, name, boxPrice, quantity }) => (
          <li key={productId} className="flex items-center justify-between gap-2 rounded-lg bg-slate-100 p-2">
            <div className="flex min-w-0 flex-col">
              <span className="text-[15px] leading-snug font-semibold text-slate-900">{name}</span>
              <span className="text-xs text-slate-500 tabular-nums">
                {formatMNT(boxPrice)} × {quantity} {ORDER_CARD_TEXT.boxesUnit}
              </span>
            </div>
            <Price amount={boxPrice * quantity} className="shrink-0 text-sm font-semibold text-slate-900" />
          </li>
        ))}
      </ul>
      <SummaryRow
        label={ORDER_DETAIL_TEXT.total}
        value={<Price amount={calcOrderTotal(items)} className="text-lg font-bold text-slate-900" />}
        className="border-t border-slate-200 pt-3"
      />
    </section>
  )
}
