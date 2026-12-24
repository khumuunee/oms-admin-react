import { Price } from '@oms/ui/atoms/Price'
import { cardClasses } from '@oms/ui/lib/styles'
import { SummaryRow } from '@oms/ui/molecules/SummaryRow'
import { CREDIT_BALANCE_TEXT as T } from '@/lib/paymentMessages'

export interface CreditBalanceCardProps {
  balance: number
  orderCount: number
  /** Админ хараахан батлаагүй хүсэлтүүдийн дүн; `balance`-д орсон */
  pendingAmount: number
}

export function CreditBalanceCard({ balance, orderCount, pendingAmount }: CreditBalanceCardProps) {
  return (
    <section aria-label={T.title} className={`${cardClasses} flex flex-col gap-3`}>
      <div className="flex flex-col gap-1">
        <h2 className="text-xs text-slate-500">{T.title}</h2>
        <div className="flex items-baseline justify-between gap-2">
          <Price amount={balance} className="font-headline text-2xl font-bold tracking-tight text-slate-900" />
          <span className="shrink-0 text-xs text-slate-500 tabular-nums">
            {orderCount} {T.ordersUnit}
          </span>
        </div>
      </div>
      {pendingAmount > 0 && (
        <SummaryRow
          label={T.pending}
          value={<Price amount={pendingAmount} className="" />}
          className="border-t border-slate-200 pt-3"
        />
      )}
    </section>
  )
}
