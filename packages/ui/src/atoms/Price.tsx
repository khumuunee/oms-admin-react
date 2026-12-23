import { formatMNT } from '@oms/shared/lib/format'

export interface PriceProps {
  amount: number
  /** Нэгж, ж: "хайрцаг" → "180,000₮ / хайрцаг" */
  unit?: string
  className?: string
}

export function Price({ amount, unit, className = 'text-[15px] leading-5 font-semibold text-slate-900' }: PriceProps) {
  return (
    <span className={`tabular-nums ${className}`}>
      {formatMNT(amount)}
      {unit && ` / ${unit}`}
    </span>
  )
}
