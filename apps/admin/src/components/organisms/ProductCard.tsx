import { getUnitPrice } from '@oms/shared/lib/products'
import type { Product } from '@oms/shared/types/product'
import { Thumbnail } from '@oms/ui/atoms/Thumbnail'
import { ProductSummary } from '@oms/ui/molecules/ProductSummary'
import { LabeledSwitch } from '@/components/molecules/LabeledSwitch'
import { ProductCardFooter } from '@/components/molecules/ProductCardFooter'

export interface ProductCardProps {
  product: Product
  detailTo: string
  onToggleStock: (id: string, inStock: boolean) => void
  onDelete: (product: Product) => void
  className?: string
}

export function ProductCard({ product, detailTo, onToggleStock, onDelete, className = '' }: ProductCardProps) {
  const { id, name, inStock, imageUrl } = product

  return (
    <article
      className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <div className="flex items-center gap-3">
        <Thumbnail src={imageUrl} alt={name} dimmed={!inStock} />
        <ProductSummary product={product} />
        <LabeledSwitch
          checked={inStock}
          onChange={(next) => onToggleStock(id, next)}
          label="Бэлэн"
          ariaLabel={`${name} бэлэн эсэх`}
        />
      </div>
      <ProductCardFooter
        unitPrice={getUnitPrice(product)}
        detailTo={detailTo}
        onDelete={() => onDelete(product)}
        deleteAriaLabel={`${name} устгах`}
      />
    </article>
  )
}
