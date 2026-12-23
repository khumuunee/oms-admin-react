import type { Product } from '@oms/shared/types/product'
import { Checkbox } from '../atoms/Checkbox'
import { Price } from '../atoms/Price'
import { Thumbnail } from '../atoms/Thumbnail'
import { QuantityStepper } from './QuantityStepper'

export interface ProductPickRowProps {
  product: Pick<Product, 'name' | 'boxPrice' | 'imageUrl'>
  /** Үнийн нэгж, ж: "хайрцаг" */
  unit: string
  /** Сонгосон тоо. Байхгүй бол сонгогдоогүй. */
  quantity?: number
  onToggle: () => void
  onQuantityChange: (quantity: number) => void
  quantityLabel: string
  decreaseLabel: string
  increaseLabel: string
  min: number
  max: number
  className?: string
}

/** Дарж сонгодог барааны мөр. Сонгогдсон үед тоо оруулах хэсэг гарна. */
export function ProductPickRow({
  product,
  unit,
  quantity,
  onToggle,
  onQuantityChange,
  quantityLabel,
  decreaseLabel,
  increaseLabel,
  min,
  max,
  className = '',
}: ProductPickRowProps) {
  const { name, boxPrice, imageUrl } = product
  const isSelected = quantity !== undefined

  return (
    <div
      className={`flex flex-col rounded-xl border transition-colors duration-150 ease-out ${
        isSelected ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white'
      } ${className}`}
    >
      <label className="flex cursor-pointer items-center gap-3 p-2 pl-3">
        <Checkbox checked={isSelected} onChange={onToggle} aria-label={name} />
        <Thumbnail src={imageUrl} alt="" className="size-12" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] leading-5 font-semibold text-balance text-slate-900">{name}</span>
          <Price amount={boxPrice} unit={unit} className="text-xs text-slate-500" />
        </span>
      </label>
      {/* label-ийн гадна: +/- дарахад сонголт болихгүй */}
      {isSelected && (
        <div className="flex items-center justify-between gap-3 px-3 pb-2">
          <Price amount={boxPrice * quantity} />
          <QuantityStepper
            value={quantity}
            onChange={onQuantityChange}
            label={`${name} ${quantityLabel}`}
            decreaseLabel={`${name} ${decreaseLabel}`}
            increaseLabel={`${name} ${increaseLabel}`}
            min={min}
            max={max}
          />
        </div>
      )}
    </div>
  )
}
