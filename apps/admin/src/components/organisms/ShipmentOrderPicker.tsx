import { Store, Truck } from 'lucide-react'
import type { Order } from '@oms/shared/types/order'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { ShipmentOrderOption } from '@/components/organisms/ShipmentOrderOption'
import { EMPTY_SHIPPABLE_ORDERS, EMPTY_STALL_SEARCH } from '@/lib/shipmentMessages'

export interface ShipmentOrderPickerProps {
  /** Хайлтаар шүүгдсэн захиалгууд */
  orders: Order[]
  /** Хайлт хийгдсэн эсэх — хоосон үед аль төлөвийг харуулахыг шийднэ. */
  isSearching: boolean
  selectedIds: string[]
  onToggle: (id: string) => void
  onEdit: (order: Order) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  readOnly?: boolean
  /** Scroll хийж очоод тодруулах захиалгын id */
  highlightId?: string
  onHighlightEnd?: () => void
  className?: string
}

export function ShipmentOrderPicker({
  orders,
  isSearching,
  selectedIds,
  onToggle,
  onEdit,
  onPrint,
  readOnly = false,
  highlightId,
  onHighlightEnd,
  className = 'flex flex-col gap-2',
}: ShipmentOrderPickerProps) {
  if (orders.length === 0) {
    const content = isSearching ? EMPTY_STALL_SEARCH : EMPTY_SHIPPABLE_ORDERS
    return <EmptyState icon={isSearching ? Store : Truck} title={content.title} description={content.description} />
  }

  return (
    <div className={className}>
      {orders.map((order) => (
        <ShipmentOrderOption
          key={order.id}
          order={order}
          selected={selectedIds.includes(order.id)}
          onToggle={onToggle}
          onEdit={onEdit}
          onPrint={onPrint}
          readOnly={readOnly}
          isHighlighted={order.id === highlightId}
          onHighlightEnd={onHighlightEnd}
        />
      ))}
    </div>
  )
}
