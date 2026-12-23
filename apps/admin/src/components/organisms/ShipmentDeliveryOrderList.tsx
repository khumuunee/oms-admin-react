import { Store } from 'lucide-react'
import type { Order } from '@oms/shared/types/order'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { ShipmentDeliveryOrderCard } from '@/components/organisms/ShipmentDeliveryOrderCard'
import { EMPTY_DELIVERY_ORDERS, SHIPMENT_DELIVERY_TEXT as T } from '@/lib/shipmentMessages'

export interface ShipmentDeliveryOrderListProps {
  orders: Order[]
  onOpen: (order: Order) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  /** Scroll хийж очоод тодруулах захиалгын id */
  highlightId?: string
  onHighlightEnd?: () => void
  className?: string
}

export function ShipmentDeliveryOrderList({
  orders,
  onOpen,
  onPrint,
  highlightId,
  onHighlightEnd,
  className = '',
}: ShipmentDeliveryOrderListProps) {
  return (
    <section aria-label={T.ordersTitle} className={`flex flex-col gap-2 ${className}`}>
      <h2 className="text-sm font-semibold text-slate-900">{T.ordersTitle}</h2>
      {orders.length === 0 ? (
        <EmptyState icon={Store} {...EMPTY_DELIVERY_ORDERS} />
      ) : (
        <div className="flex flex-col gap-2">
          {orders.map((order) => (
            <ShipmentDeliveryOrderCard
              key={order.id}
              order={order}
              onOpen={onOpen}
              onPrint={onPrint}
              isHighlighted={order.id === highlightId}
              onHighlightEnd={onHighlightEnd}
            />
          ))}
        </div>
      )}
    </section>
  )
}
