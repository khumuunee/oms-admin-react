import { Price } from '@/components/atoms/Price'
import { QuantityStepper } from '@/components/molecules/QuantityStepper'

export interface ProductQuantityRowProps {
  name: string
  boxPrice: number
  /** Үнийн нэгж, ж: "хайрцаг" */
  unit: string
  quantity: number
  onQuantityChange: (quantity: number) => void
  decreaseLabel: string
  increaseLabel: string
  className?: string
}

export function ProductQuantityRow({
  name,
  boxPrice,
  unit,
  quantity,
  onQuantityChange,
  decreaseLabel,
  increaseLabel,
  className = '',
}: ProductQuantityRowProps) {
  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-100 p-2 ${className}`}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] leading-5 font-semibold text-balance text-slate-900">{name}</span>
        <Price amount={boxPrice} unit={unit} className="text-xs text-slate-500" />
      </div>
      <QuantityStepper
        value={quantity}
        onChange={onQuantityChange}
        decreaseLabel={`${name}: ${decreaseLabel}`}
        increaseLabel={`${name}: ${increaseLabel}`}
      />
    </div>
  )
}
