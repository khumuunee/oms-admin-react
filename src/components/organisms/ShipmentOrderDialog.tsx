import { X } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Price } from '@/components/atoms/Price'
import { OrderItemLine } from '@/components/molecules/OrderItemLine'
import { Modal } from '@/components/organisms/Modal'
import { SHIPMENT_ORDER_DIALOG_TEXT as T, SHIPMENT_ORDER_TEXT } from '@/lib/shipmentMessages'
import { calcOrderTotals } from '@/lib/shipments'
import { iconButtonClasses } from '@/lib/styles'
import type { ShipmentOrder } from '@/types/shipment'

export interface ShipmentOrderDialogProps {
  /** `null` бол хаалттай */
  order: ShipmentOrder | null
  onClose: () => void
}

const TITLE_ID = 'shipment-order-dialog-title'

/** Ачилтанд оруулах захиалгын барааны дэлгэрэнгүй pop-up. */
export function ShipmentOrderDialog({ order, onClose }: ShipmentOrderDialogProps) {
  return (
    <Modal open={order !== null} onClose={onClose} labelledBy={TITLE_ID}>
      {order && <ShipmentOrderDialogContent order={order} onClose={onClose} />}
    </Modal>
  )
}

interface ShipmentOrderDialogContentProps {
  order: ShipmentOrder
  onClose: () => void
}

function ShipmentOrderDialogContent({ order, onClose }: ShipmentOrderDialogContentProps) {
  const { code, stall, contactName, phone, items } = order
  const { boxCount, totalAmount } = calcOrderTotals(order)

  return (
    <div className="flex flex-col gap-3 p-4">
      <header className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{code}</span>
          <h2 id={TITLE_ID} className="font-headline text-lg leading-snug font-bold text-slate-900">
            {stall} {SHIPMENT_ORDER_TEXT.stallSuffix}
          </h2>
          <p className="text-xs text-slate-500 tabular-nums">
            {contactName} • {phone}
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label={T.closeLabel} className={iconButtonClasses('muted')}>
          <X size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <OrderItemLine key={item.productId} item={item} />
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <span className="text-xs text-slate-500 tabular-nums">
          {T.totalPrefix} {boxCount} {T.boxesUnit}
        </span>
        <Price amount={totalAmount} className="text-base leading-[22px] font-semibold text-blue-600" />
      </div>

      <Button onClick={onClose} className="min-h-11 w-full">
        {T.closeLabel}
      </Button>
    </div>
  )
}
