import { Store, Truck } from 'lucide-react'
import { EmptyState } from '@/components/molecules/EmptyState'
import { ShipmentOrderOption } from '@/components/organisms/ShipmentOrderOption'
import { EMPTY_SHIPPABLE_ORDERS, EMPTY_STALL_SEARCH } from '@/lib/shipmentMessages'
import type { ShipmentOrder } from '@/types/shipment'

export interface ShipmentOrderPickerProps {
  /** Хайлтаар шүүгдсэн захиалгууд */
  orders: ShipmentOrder[]
  /** Хайлт хийгдсэн эсэх — хоосон үед аль төлөвийг харуулахыг шийднэ. */
  isSearching: boolean
  selectedIds: string[]
  onToggle: (id: string) => void
  onShowDetails: (order: ShipmentOrder) => void
  className?: string
}

export function ShipmentOrderPicker({
  orders,
  isSearching,
  selectedIds,
  onToggle,
  onShowDetails,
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
          onShowDetails={onShowDetails}
        />
      ))}
    </div>
  )
}
