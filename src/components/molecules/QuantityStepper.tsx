import { Minus, Plus } from 'lucide-react'
import { IconButton } from '@/components/atoms/IconButton'

export interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  decreaseLabel: string
  increaseLabel: string
  min?: number
  className?: string
}

export function QuantityStepper({
  value,
  onChange,
  decreaseLabel,
  increaseLabel,
  min = 0,
  className = '',
}: QuantityStepperProps) {
  return (
    <div className={`flex shrink-0 items-center gap-1 ${className}`}>
      <IconButton
        icon={Minus}
        label={decreaseLabel}
        variant="stepper"
        size="sm"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      />
      <span aria-live="polite" className="min-w-6 text-center text-[15px] leading-5 font-semibold text-slate-900 tabular-nums">
        {value}
      </span>
      <IconButton icon={Plus} label={increaseLabel} variant="stepper" size="sm" onClick={() => onChange(value + 1)} />
    </div>
  )
}
