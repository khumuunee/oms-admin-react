import type { SelectHTMLAttributes } from 'react'
import { fieldClasses, fieldToneClasses, type FieldTone } from '@/lib/styles'
import type { Option } from '@/types/common'

export interface SelectProps<T extends string>
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange'> {
  value: T
  options: Option<T>[]
  onValueChange: (value: T) => void
  tone?: FieldTone
}

export function Select<T extends string>({
  value,
  options,
  onValueChange,
  tone = 'white',
  className = '',
  ...props
}: SelectProps<T>) {
  return (
    <select
      value={value}
      onChange={(e) => {
        const next = options.find((o) => o.value === e.target.value)
        if (next) onValueChange(next.value)
      }}
      className={`${fieldClasses} ${fieldToneClasses[tone]} appearance-none px-3 ${className}`}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
