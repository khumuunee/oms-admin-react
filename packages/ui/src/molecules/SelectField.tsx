import { ChevronDown, type LucideIcon } from 'lucide-react'
import type { Option } from '@oms/shared/types/common'
import { Select } from '../atoms/Select'
import type { FieldTone } from '../lib/styles'

export interface SelectFieldProps<T extends string> {
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  label: string
  id?: string
  required?: boolean
  disabled?: boolean
  tone?: FieldTone
  /** Зүүн талд харагдах икон (ж: зах сонгоход `Store`). */
  icon?: LucideIcon
  className?: string
}

export function SelectField<T extends string>({
  value,
  options,
  onChange,
  label,
  id,
  required,
  disabled,
  tone,
  icon: Icon,
  className = '',
}: SelectFieldProps<T>) {
  return (
    <div className={`relative flex w-full items-center ${className}`}>
      {Icon && <Icon size={20} aria-hidden="true" className="pointer-events-none absolute left-3 text-slate-500" />}
      <Select
        value={value}
        options={options}
        onValueChange={onChange}
        aria-label={label}
        id={id}
        required={required}
        disabled={disabled}
        tone={tone}
        className={`cursor-pointer pr-10 disabled:cursor-not-allowed disabled:opacity-60 ${Icon ? 'pl-10' : ''}`}
      />
      <ChevronDown
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 text-slate-500"
      />
    </div>
  )
}
