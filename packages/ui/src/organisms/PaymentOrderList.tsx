import { formatDateTime } from '@oms/shared/lib/format'
import type { PaymentOrder } from '@oms/shared/types/payment'
import { Price } from '../atoms/Price'

const T = {
  ordersTitle: 'Төлбөрт багтсан захиалгууд',
  boxesUnit: 'хайрцаг',
  typesUnit: 'төрлийн бараа',
} as const

export interface PaymentOrderListProps {
  orders: PaymentOrder[]
  className?: string
}

/** Төлбөрийн хүсэлтэд багтсан захиалгууд. */
export function PaymentOrderList({ orders, className = '' }: PaymentOrderListProps) {
  return (
    <section aria-label={T.ordersTitle} className={`flex flex-col gap-2 ${className}`}>
      <h2 className="text-sm font-semibold text-slate-900">{T.ordersTitle}</h2>
      <ul className="flex flex-col gap-2">
        {orders.map(({ orderId, code, createdAt, boxCount, productTypeCount, amount }) => (
          <li
            key={orderId}
            className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          >
            <div className="flex min-w-0 flex-col gap-1 text-xs text-slate-500 tabular-nums">
              <span className="flex flex-wrap items-center gap-x-2">
                <span className="font-mono font-medium text-slate-900">#{code}</span>
                <time dateTime={createdAt}>{formatDateTime(createdAt)}</time>
              </span>
              <span>
                {boxCount} {T.boxesUnit} • {productTypeCount} {T.typesUnit}
              </span>
            </div>
            <Price amount={amount} className="shrink-0 text-[15px] leading-5 font-semibold text-slate-900" />
          </li>
        ))}
      </ul>
    </section>
  )
}
