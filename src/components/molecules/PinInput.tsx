import { toDigits } from '@/lib/format'
import { PIN_LENGTH } from '@/lib/pin'

export interface PinInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  /** Алдааны элементийн id; өгвөл нүднүүд улаан болно. */
  errorId?: string
  readOnly?: boolean
  autoFocus?: boolean
}

/** Нүднүүдийн дээр тунгалаг нэг input байрлана — paste, backspace, дэлгэц уншигч хэвийн ажиллана. */
export function PinInput({ id, value, onChange, errorId, readOnly = false, autoFocus = false }: PinInputProps) {
  const activeIndex = Math.min(value.length, PIN_LENGTH - 1)

  return (
    <div className="group relative mx-auto w-fit">
      <input
        id={id}
        type="password"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        readOnly={readOnly}
        autoFocus={autoFocus}
        aria-invalid={errorId !== undefined}
        aria-describedby={errorId}
        onChange={(e) => onChange(toDigits(e.target.value).slice(0, PIN_LENGTH))}
        onSelect={(e) => {
          // Курсор харагдахгүй тул үргэлж төгсгөлд нь байлгана.
          const input = e.currentTarget
          const end = input.value.length
          if (input.selectionStart !== end) input.setSelectionRange(end, end)
        }}
        className="absolute inset-0 z-10 size-full cursor-text text-base opacity-0"
      />
      <div aria-hidden="true" className="flex gap-3">
        {Array.from({ length: PIN_LENGTH }, (_, index) => (
          <span
            key={index}
            className={`flex size-14 items-center justify-center rounded-xl border bg-white transition-colors duration-150 ${
              errorId ? 'border-red-600' : 'border-slate-200'
            } ${
              index === activeIndex
                ? 'group-focus-within:border-blue-600 group-focus-within:ring-2 group-focus-within:ring-blue-600/15'
                : ''
            }`}
          >
            {index < value.length && <span className="size-3 rounded-full bg-slate-900" />}
          </span>
        ))}
      </div>
    </div>
  )
}
