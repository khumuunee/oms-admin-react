import type { Option } from '@oms/shared/types/common'

export interface FilterChipsProps<T extends string> {
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  label: string
  className?: string
}

/** Хэвтээ гүйлгэдэг шүүлтүүрийн товчнууд (нэг сонголт). */
export function FilterChips<T extends string>({
  value,
  options,
  onChange,
  label,
  className = '',
}: FilterChipsProps<T>) {
  return (
    // -m-1 p-1: focus ring overflow-д таслагдахаас сэргийлнэ
    <div
      role="group"
      aria-label={label}
      className={`-m-1 flex items-center gap-2 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={`inline-flex min-h-9 shrink-0 items-center justify-center rounded-full border px-3 py-2 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none ${
              selected
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
