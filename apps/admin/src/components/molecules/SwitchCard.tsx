import { Switch } from '@oms/ui/atoms/Switch'
import { cardClasses } from '@oms/ui/lib/styles'

export interface SwitchCardProps {
  title: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
  onLabel: string
  offLabel: string
  className?: string
}

export function SwitchCard({
  title,
  description,
  checked,
  onChange,
  onLabel,
  offLabel,
  className = '',
}: SwitchCardProps) {
  return (
    <section aria-label={title} className={`${cardClasses} flex items-center justify-between gap-3 ${className}`}>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[15px] leading-5 font-semibold text-slate-900">{title}</span>
        <span className="text-xs text-balance text-slate-500">{description}</span>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className={`text-xs font-medium ${checked ? 'text-green-700' : 'text-slate-500'}`}>
          {checked ? onLabel : offLabel}
        </span>
        <Switch checked={checked} onChange={onChange} label={title} />
      </div>
    </section>
  )
}
