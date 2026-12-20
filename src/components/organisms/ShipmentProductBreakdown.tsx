import { Package } from 'lucide-react'
import { EmptyState } from '@/components/molecules/EmptyState'
import { ProductBreakdownRow } from '@/components/molecules/ProductBreakdownRow'
import { EMPTY_SELECTED_PRODUCTS } from '@/lib/shipmentMessages'
import type { ShipmentProductTotal } from '@/types/shipment'

export interface ShipmentProductBreakdownProps {
  products: ShipmentProductTotal[]
  className?: string
}

/** Сонгосон захиалгуудын барааг нэгтгэсэн жагсаалт ("Бараагаар"). */
export function ShipmentProductBreakdown({ products, className = 'flex flex-col gap-2' }: ShipmentProductBreakdownProps) {
  if (products.length === 0) {
    return (
      <EmptyState icon={Package} title={EMPTY_SELECTED_PRODUCTS.title} description={EMPTY_SELECTED_PRODUCTS.description} />
    )
  }

  return (
    <div className={className}>
      {products.map((product) => (
        <ProductBreakdownRow key={product.productId} product={product} />
      ))}
    </div>
  )
}
