import { Price } from '@/components/atoms/Price'
import { Thumbnail } from '@/components/atoms/Thumbnail'
import type { Product } from '@/types/product'

export interface ProductPickRowProps {
  product: Pick<Product, 'name' | 'boxPrice' | 'imageUrl'>
  /** Үнийн нэгж, ж: "хайрцаг" */
  unit: string
  addLabel: string
  onAdd: () => void
  className?: string
}

export function ProductPickRow({ product, unit, addLabel, onAdd, className = '' }: ProductPickRowProps) {
  const { name, boxPrice, imageUrl } = product

  return (
    <div className={`flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 ${className}`}>
      <Thumbnail src={imageUrl} alt={name} className="size-12" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] leading-5 font-semibold text-balance text-slate-900">{name}</span>
        <Price amount={boxPrice} unit={unit} className="text-xs text-slate-500" />
      </div>
      <button
        type="button"
        onClick={onAdd}
        aria-label={`${name}: ${addLabel}`}
        className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 transition-colors duration-150 ease-out hover:bg-blue-600 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
      >
        {addLabel}
      </button>
    </div>
  )
}
