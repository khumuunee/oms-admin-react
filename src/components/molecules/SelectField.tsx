import { ChevronDown } from 'lucide-react'
import { Select } from '@/components/atoms/Select'
import type { Option } from '@/types/common'

export interface SelectFieldProps<T extends string> {
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  label: string
}

export function SelectField<T extends string>({ value, options, onChange, label }: SelectFieldProps<T>) {
  return (
    <div className="relative flex w-full items-center">
      <Select value={value} options={options} onValueChange={onChange} aria-label={label} className="pr-10" />
      <ChevronDown
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 text-slate-500"
      />
    </div>
  )
}
