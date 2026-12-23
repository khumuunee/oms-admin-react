import { Badge } from '@/components/atoms/Badge'
import { Price } from '@/components/atoms/Price'
import type { Product } from '@/types/product'

export interface ProductSummaryProps {
  product: Pick<Product, 'name' | 'category' | 'origin' | 'unitsPerBox' | 'boxPrice' | 'inStock'>
  className?: string
}

/** Нэр, мета мэдээлэл, үнэ, "Дууссан" тэмдэг */
export function ProductSummary({ product, className = '' }: ProductSummaryProps) {
  const { name, category, origin, unitsPerBox, boxPrice, inStock } = product

  return (
    <div className={`flex min-w-0 flex-1 flex-col gap-1 ${className}`}>
      <h2 className="text-[15px] leading-snug font-semibold text-slate-900">{name}</h2>
      <p className="text-xs text-balance text-slate-500">
        {category} • {origin} • 1 хайрцаг = {unitsPerBox} ш
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Price amount={boxPrice} unit="хайрцаг" />
        {!inStock && <Badge variant="muted">Дууссан</Badge>}
      </div>
    </div>
  )
}
