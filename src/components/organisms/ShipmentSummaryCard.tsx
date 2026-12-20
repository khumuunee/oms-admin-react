import { Price } from '@/components/atoms/Price'
import { SummaryRow } from '@/components/molecules/SummaryRow'
import { SHIPMENT_SUMMARY_TEXT as T } from '@/lib/shipmentMessages'
import type { ShipmentTotals } from '@/types/shipment'

export interface ShipmentSummaryCardProps {
  totals: ShipmentTotals
  className?: string
}

export function ShipmentSummaryCard({ totals, className = '' }: ShipmentSummaryCardProps) {
  const { orderCount, productTypeCount, boxCount, totalAmount } = totals

  return (
    <section
      aria-label={T.title}
      className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <h2 className="text-[15px] leading-5 font-semibold text-slate-900">{T.title}</h2>
      <SummaryRow label={T.orders} value={`${orderCount} ${T.ordersUnit}`} />
      <SummaryRow label={T.types} value={`${productTypeCount} ${T.typesUnit}`} />
      <SummaryRow label={T.boxes} value={`${boxCount} ${T.boxesUnit}`} />
      <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <span className="text-[15px] leading-5 font-semibold text-slate-900">{T.total}</span>
        <Price amount={totalAmount} className="text-base leading-[22px] font-semibold text-blue-600" />
      </div>
    </section>
  )
}
