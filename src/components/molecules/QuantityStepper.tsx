import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { IconButton } from '@/components/atoms/IconButton'
import { toDigits } from '@/lib/format'

export interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  /** Тоон талбарын aria-label */
  label: string
  decreaseLabel: string
  increaseLabel: string
  min: number
  max: number
  className?: string
}

export function QuantityStepper({
  value,
  onChange,
  label,
  decreaseLabel,
  increaseLabel,
  min,
  max,
  className = '',
}: QuantityStepperProps) {
  // Бичиж байх үед талбар түр хоосон байж болно; фокус алдахад жинхэнэ утга руу буцна.
  const [draft, setDraft] = useState<string | null>(null)

  const handleInput = (raw: string) => {
    const digits = toDigits(raw)
    const next = Math.min(max, Number(digits))
    setDraft(digits && String(next))
    if (next >= min) onChange(next)
  }

  const step = (delta: number) => {
    setDraft(null)
    onChange(value + delta)
  }

  return (
    <div className={`flex shrink-0 items-center gap-1 ${className}`}>
      <IconButton
        icon={Minus}
        label={decreaseLabel}
        variant="stepper"
        disabled={value <= min}
        onClick={() => step(-1)}
      />
      <input
        inputMode="numeric"
        aria-label={label}
        value={draft ?? value}
        onChange={(e) => handleInput(e.target.value)}
        onBlur={() => setDraft(null)}
        className="h-10 w-14 rounded-xl border border-slate-200 bg-white text-center text-[15px] font-semibold text-slate-900 tabular-nums transition-colors duration-150 ease-out focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
      />
      <IconButton
        icon={Plus}
        label={increaseLabel}
        variant="stepper"
        disabled={value >= max}
        onClick={() => step(1)}
      />
    </div>
  )
}
