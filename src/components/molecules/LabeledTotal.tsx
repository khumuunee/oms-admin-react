import { Price } from '@/components/atoms/Price'

export interface LabeledTotalProps {
  label: string
  amount: number
  className?: string
}

export function LabeledTotal({ label, amount, className = '' }: LabeledTotalProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <span className="text-[11px] leading-[14px] font-medium text-slate-500">{label}</span>
      <Price amount={amount} className="text-base leading-[22px] font-semibold text-slate-900" />
    </div>
  )
}
