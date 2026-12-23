import { X } from 'lucide-react'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Order } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { Button } from '@oms/ui/atoms/Button'
import { Price } from '@oms/ui/atoms/Price'
import { iconButtonClasses } from '@oms/ui/lib/styles'
import { Modal } from '@oms/ui/organisms/Modal'
import { OrderItemRow } from '@/components/molecules/OrderItemRow'
import { SHIPMENT_HANDOVER_TEXT as T, SHIPMENT_ORDER_TEXT } from '@/lib/shipmentMessages'
import { toOrderItemRows } from '@/lib/shipments'

export interface ShipmentHandoverDialogProps {
  /** `null` бол хаалттай */
  order: Order | null
  /** Барааны ангиллыг авах каталог */
  products: Product[]
  isHandingOver: boolean
  onHandOver: (order: Order) => void
  onClose: () => void
}

const TITLE_ID = 'handover-dialog-title'

/** Захиалгын бараа, нийт дүнг харуулж "Хүлээлцэх" үйлдэл хийх pop-up. */
export function ShipmentHandoverDialog({ order, products, isHandingOver, onHandOver, onClose }: ShipmentHandoverDialogProps) {
  return (
    <Modal open={order !== null} onClose={onClose} labelledBy={TITLE_ID}>
      {order && (
        <div className="flex max-h-[85dvh] flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{order.code}</span>
              <h2 id={TITLE_ID} className="font-headline text-lg leading-snug font-bold text-slate-900">
                {order.customer.stall} {SHIPMENT_ORDER_TEXT.stallSuffix}
              </h2>
              <p className="text-xs text-slate-500 tabular-nums">
                {order.customer.contactName} • {order.customer.phone}
              </p>
            </div>
            <button type="button" onClick={onClose} aria-label={T.closeLabel} className={iconButtonClasses('muted')}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="flex min-h-0 flex-col gap-2 overflow-y-auto">
            {toOrderItemRows(order.items, products).map((item) => (
              <OrderItemRow key={item.productId} item={item} />
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
            <span className="text-xs text-slate-700 tabular-nums">
              {T.totalPrefix} {countOrderBoxes(order.items)} {T.boxesUnit}
            </span>
            <Price amount={calcOrderTotal(order.items)} className="text-base leading-[22px] font-semibold text-blue-600" />
          </div>

          {order.status === 'handed-over' ? (
            <Button variant="secondary" onClick={onClose} className="h-11 w-full">
              {T.close}
            </Button>
          ) : (
            <Button onClick={() => onHandOver(order)} disabled={isHandingOver} className="h-11 w-full disabled:opacity-60">
              {isHandingOver ? T.handingOver : T.handOver}
            </Button>
          )}
        </div>
      )}
    </Modal>
  )
}
