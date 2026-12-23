import type { ReactNode } from 'react'
import { Package } from 'lucide-react'
import type { Product } from '@oms/shared/types/product'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { ProductCard } from '@/components/organisms/ProductCard'

export interface ProductListProps {
  products: Product[]
  getDetailPath: (product: Product) => string
  onToggleStock: (id: string, inStock: boolean) => void
  onDelete: (product: Product) => void
  /** Grid-ийн баганын тоог солих (ж: desktop дизайн ирэхэд). */
  className?: string
  /** Жагсаалт хоосон үед үндсэн "олдсонгүй"-ийн оронд харуулах төлөв (ж: анхны хоосон каталог). */
  emptyState?: ReactNode
}

const DEFAULT_GRID = 'grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3'

export function ProductList({
  products,
  getDetailPath,
  onToggleStock,
  onDelete,
  className = DEFAULT_GRID,
  emptyState,
}: ProductListProps) {
  if (products.length === 0) {
    if (emptyState) return emptyState
    return (
      <EmptyState
        icon={Package}
        title="Тохирох бараа олдсонгүй"
        description="Хайлтын үг эсвэл шүүлтүүрээ өөрчлөөд дахин оролдоно уу."
      />
    )
  }

  return (
    <section aria-label="Барааны жагсаалт" className={className}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          detailTo={getDetailPath(product)}
          onToggleStock={onToggleStock}
          onDelete={onDelete}
        />
      ))}
    </section>
  )
}
