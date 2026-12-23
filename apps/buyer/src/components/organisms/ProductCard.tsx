import { ShoppingCart, Trash2 } from 'lucide-react'
import { formatMNT } from '@oms/shared/lib/format'
import { MAX_ITEM_QUANTITY, MIN_ITEM_QUANTITY } from '@oms/shared/lib/orders'
import { getUnitPrice } from '@oms/shared/lib/products'
import type { Product } from '@oms/shared/types/product'
import { Button } from '@oms/ui/atoms/Button'
import { IconButton } from '@oms/ui/atoms/IconButton'
import { Thumbnail } from '@oms/ui/atoms/Thumbnail'
import { ProductSummary } from '@oms/ui/molecules/ProductSummary'
import { QuantityStepper } from '@oms/ui/molecules/QuantityStepper'
import { PRODUCT_CARD_TEXT } from '@/lib/productMessages'

export interface ProductCardProps {
  product: Product
  /** Сагсан дахь хайрцагны тоо, байхгүй бол 0 */
  quantity: number
  onAdd: () => void
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
  className?: string
}

export function ProductCard({ product, quantity, onAdd, onQuantityChange, onRemove, className = '' }: ProductCardProps) {
  const { name, inStock, imageUrl } = product

  return (
    <article
      className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <div className="flex items-center gap-3">
        <Thumbnail src={imageUrl} alt={name} dimmed={!inStock} />
        <ProductSummary product={product} />
      </div>
      <div className="flex min-h-12 items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <span className="text-xs text-slate-500 tabular-nums">
          {PRODUCT_CARD_TEXT.unitPrefix} {formatMNT(getUnitPrice(product))}
        </span>
        {quantity > 0 ? (
          <div className="flex items-center gap-1">
            <IconButton icon={Trash2} label={`${name} ${PRODUCT_CARD_TEXT.remove}`} variant="danger" onClick={onRemove} />
            {inStock && (
              <QuantityStepper
                value={quantity}
                onChange={onQuantityChange}
                label={`${name} ${PRODUCT_CARD_TEXT.quantity}`}
                decreaseLabel={`${name} ${PRODUCT_CARD_TEXT.decrease}`}
                increaseLabel={`${name} ${PRODUCT_CARD_TEXT.increase}`}
                min={MIN_ITEM_QUANTITY}
                max={MAX_ITEM_QUANTITY}
              />
            )}
          </div>
        ) : (
          <Button
            onClick={onAdd}
            disabled={!inStock}
            aria-label={`${name} ${PRODUCT_CARD_TEXT.addLabel}`}
            className="disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart size={16} aria-hidden="true" />
            {PRODUCT_CARD_TEXT.add}
          </Button>
        )}
      </div>
    </article>
  )
}
