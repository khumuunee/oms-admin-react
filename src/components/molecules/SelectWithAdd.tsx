import { Plus } from 'lucide-react'
import { IconButton } from '@/components/atoms/IconButton'
import { SelectField } from '@/components/molecules/SelectField'
import type { Option } from '@/types/common'

export interface SelectWithAddProps<T extends string> {
  id: string
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  label: string
  /** "+" товчны aria-label */
  addLabel: string
  onAdd: () => void
  required?: boolean
  className?: string
}

export function SelectWithAdd<T extends string>({
  id,
  value,
  options,
  onChange,
  label,
  addLabel,
  onAdd,
  required,
  className = '',
}: SelectWithAddProps<T>) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <SelectField
        id={id}
        value={value}
        options={options}
        onChange={onChange}
        label={label}
        required={required}
        className="min-w-0 flex-1"
      />
      <IconButton icon={Plus} label={addLabel} variant="soft" size="lg" onClick={onAdd} />
    </div>
  )
}
