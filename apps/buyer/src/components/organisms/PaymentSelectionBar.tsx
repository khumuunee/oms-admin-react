import type { PaymentOrder } from '@oms/shared/types/payment'
import { Button } from '@oms/ui/atoms/Button'
import { Price } from '@oms/ui/atoms/Price'
import { StickyActionBar } from '@oms/ui/organisms/StickyActionBar'
import { PAYABLE_ORDERS_TEXT as T } from '@/lib/paymentMessages'
import { sumPaymentOrders } from '@/lib/payments'

export interface PaymentSelectionBarProps {
  selected: PaymentOrder[]
  onPay: () => void
}

/** Доод тогтмол мөр: сонгосон захиалгын тоо, нийт дүн ба төлөх товч. */
export function PaymentSelectionBar({ selected, onPay }: PaymentSelectionBarProps) {
  return (
    <StickyActionBar>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="text-xs text-slate-500 tabular-nums">
            {selected.length} {T.selectedUnit}
          </span>
          <Price
            amount={sumPaymentOrders(selected)}
            className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900"
          />
        </div>
        <Button onClick={onPay} className="min-h-11 px-6">
          {T.pay}
        </Button>
      </div>
    </StickyActionBar>
  )
}
