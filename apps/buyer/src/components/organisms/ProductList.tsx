import { Package } from 'lucide-react'
import type { EmptyStateContent } from '@oms/shared/types/common'
import type { Product } from '@oms/shared/types/product'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { ProductCard } from '@/components/organisms/ProductCard'
import { PRODUCT_PAGE_TEXT } from '@/lib/productMessages'

export interface ProductListProps {
  products: Product[]
  getQuantity: (productId: string) => number
  onAdd: (productId: string) => void
  onQuantityChange: (productId: string, quantity: number) => void
  onRemove: (productId: string) => void
  /** Жагсаалт хоосон үеийн текст */
  empty: EmptyStateContent
  className?: string
}

export function ProductList({
  products,
  getQuantity,
  onAdd,
  onQuantityChange,
  onRemove,
  empty,
  className = 'grid grid-cols-1 gap-3',
}: ProductListProps) {
  if (products.length === 0) return <EmptyState icon={Package} title={empty.title} description={empty.description} />

  return (
    <section aria-label={PRODUCT_PAGE_TEXT.listLabel} className={className}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={getQuantity(product.id)}
          onAdd={() => onAdd(product.id)}
          onQuantityChange={(quantity) => onQuantityChange(product.id, quantity)}
          onRemove={() => onRemove(product.id)}
        />
      ))}
    </section>
  )
}
