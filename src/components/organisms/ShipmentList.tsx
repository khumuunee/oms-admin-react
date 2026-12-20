import type { ReactNode } from 'react'
import { Truck } from 'lucide-react'
import { EmptyState } from '@/components/molecules/EmptyState'
import { ShipmentCard } from '@/components/organisms/ShipmentCard'
import { EMPTY_FILTERED_SHIPMENTS, SHIPMENT_CARD_TEXT } from '@/lib/shipmentMessages'
import type { Shipment } from '@/types/shipment'

export interface ShipmentListProps {
  shipments: Shipment[]
  getDeliveryPath: (shipment: Shipment) => string
  getDetailPath: (shipment: Shipment) => string
  /** Хоосон үед харуулах төлөв. Өгөөгүй бол "Тохирох ачилт олдсонгүй". */
  emptyState?: ReactNode
  /** Scroll хийж очоод тодруулах ачилтын id */
  highlightId?: string
  onHighlightEnd?: () => void
  className?: string
}

export function ShipmentList({
  shipments,
  getDeliveryPath,
  getDetailPath,
  emptyState,
  highlightId,
  onHighlightEnd,
  className = 'grid grid-cols-1 gap-3',
}: ShipmentListProps) {
  if (shipments.length === 0) {
    return (
      emptyState ?? (
        <EmptyState
          icon={Truck}
          title={EMPTY_FILTERED_SHIPMENTS.title}
          description={EMPTY_FILTERED_SHIPMENTS.description}
        />
      )
    )
  }

  return (
    <section aria-label={SHIPMENT_CARD_TEXT.listLabel} className={className}>
      {shipments.map((shipment) => (
        <ShipmentCard
          key={shipment.id}
          shipment={shipment}
          deliveryTo={getDeliveryPath(shipment)}
          detailTo={getDetailPath(shipment)}
          isHighlighted={shipment.id === highlightId}
          onHighlightEnd={onHighlightEnd}
        />
      ))}
    </section>
  )
}
