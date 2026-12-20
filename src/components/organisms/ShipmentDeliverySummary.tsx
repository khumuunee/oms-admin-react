import { Badge } from '@/components/atoms/Badge'
import { Price } from '@/components/atoms/Price'
import { SHIPMENT_DELIVERY_TEXT as T } from '@/lib/shipmentMessages'
import type { Shipment } from '@/types/shipment'

export interface ShipmentDeliverySummaryProps {
  shipment: Shipment
  /** Хүлээлцсэн захиалгын тоо */
  deliveredCount: number
  className?: string
}

/** Хүргэлтийн дэлгэцийн дээд карт: ачилтын дугаар, хүргэлтийн явц, зах, нийт дүн. */
export function ShipmentDeliverySummary({ shipment, deliveredCount, className = '' }: ShipmentDeliverySummaryProps) {
  const { code, market, orderCount, productTypeCount, boxCount, totalAmount } = shipment
  const isComplete = orderCount > 0 && deliveredCount >= orderCount
  const progress = orderCount > 0 ? Math.round((deliveredCount / orderCount) * 100) : 0

  return (
    <section
      aria-label={T.summaryLabel}
      className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{code}</span>
        <Badge variant={isComplete ? 'success' : 'primary'}>
          {T.deliveredLabel} {deliveredCount}/{orderCount} {T.deliveredUnit}
        </Badge>
      </div>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-headline text-lg leading-snug font-bold text-slate-900">{market}</h2>
        <Price amount={totalAmount} className="text-[15px] leading-5 font-semibold text-blue-600" />
      </div>
      <p className="text-xs text-slate-500 tabular-nums">
        {T.totalPrefix} {boxCount} {T.boxesUnit} • {productTypeCount} {T.typesUnit}
      </p>
      <div
        role="progressbar"
        aria-label={T.deliveredLabel}
        aria-valuemin={0}
        aria-valuemax={orderCount}
        aria-valuenow={deliveredCount}
        className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-200 ease-out ${isComplete ? 'bg-green-600' : 'bg-blue-600'}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  )
}
