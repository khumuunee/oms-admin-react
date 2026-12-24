import { formatDateTime } from '@oms/shared/lib/format'
import type { PaymentOrder } from '@oms/shared/types/payment'
import { Checkbox } from '@oms/ui/atoms/Checkbox'
import { Price } from '@oms/ui/atoms/Price'
import { PAYABLE_ORDERS_TEXT as T } from '@/lib/paymentMessages'

export interface PayableOrderListProps {
  orders: PaymentOrder[]
  selected: PaymentOrder[]
  onToggle: (orderId: string) => void
  onToggleAll: () => void
}

/** Төлөх захиалгаа сонгох жагсаалт. */
export function PayableOrderList({ orders, selected, onToggle, onToggleAll }: PayableOrderListProps) {
  return (
    <section aria-label={T.listLabel} className="flex flex-col gap-2">
      <label className="flex min-h-10 cursor-pointer items-center gap-3 px-3 text-sm font-medium text-slate-700">
        <Checkbox checked={selected.length === orders.length} onChange={onToggleAll} />
        {T.selectAll}
      </label>
      <ul className="flex flex-col gap-2">
        {orders.map((order) => {
          const { orderId, code, createdAt, boxCount, productTypeCount, amount } = order
          const isSelected = selected.includes(order)
          return (
            <li key={orderId}>
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 ease-out ${
                  isSelected ? 'border-blue-600' : 'border-slate-200'
                }`}
              >
                <Checkbox checked={isSelected} onChange={() => onToggle(orderId)} />
                <span className="flex min-w-0 flex-1 flex-col gap-1 text-xs text-slate-500 tabular-nums">
                  <span className="font-mono text-sm font-medium text-slate-900">#{code}</span>
                  <time dateTime={createdAt}>{formatDateTime(createdAt)}</time>
                  <span>
                    {productTypeCount} {T.typesUnit} • {boxCount} {T.boxesUnit}
                  </span>
                </span>
                <Price amount={amount} className="shrink-0 text-[15px] leading-5 font-semibold text-slate-900" />
              </label>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
