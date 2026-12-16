import { Switch } from '@/components/atoms/Switch'

export interface LabeledSwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  /** Харагдах шошго */
  label: string
  /** Дэлгэц уншигчид зориулсан шошго */
  ariaLabel: string
  disabled?: boolean
}

export function LabeledSwitch({ checked, onChange, label, ariaLabel, disabled }: LabeledSwitchProps) {
  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <Switch checked={checked} onChange={onChange} label={ariaLabel} disabled={disabled} />
      <span className={`text-[11px] leading-[14px] font-medium ${checked ? 'text-green-700' : 'text-slate-500'}`}>
        {label}
      </span>
    </div>
  )
}
