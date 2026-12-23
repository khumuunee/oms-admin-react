import type { Option } from '@oms/shared/types/common'

export interface ChoiceButtonsProps<T extends string> {
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  label: string
  disabled?: boolean
  className?: string
}

/** Тэнцүү өргөнтэй товчнуудаас нэгийг сонгоно (ж: захиалгын төлөв). */
export function ChoiceButtons<T extends string>({
  value,
  options,
  onChange,
  label,
  disabled = false,
  className = '',
}: ChoiceButtonsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`grid gap-1 ${className}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={`min-h-10 rounded-lg border px-1 py-1 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
              selected
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-slate-100 text-slate-700 enabled:hover:bg-slate-200'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
