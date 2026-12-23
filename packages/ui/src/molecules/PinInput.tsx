import type { Ref } from 'react'
import { toDigits } from '@oms/shared/lib/format'
import { PIN_LENGTH } from '@oms/shared/lib/pin'

export interface PinInputProps {
  id: string
  value: string
  onChange: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
  ref?: Ref<HTMLInputElement>
  /** Алдааны элементийн id; өгвөл нүднүүд улаан болно. */
  errorId?: string
  readOnly?: boolean
  autoFocus?: boolean
}

/**
 * Нүднүүдийн дээр тунгалаг нэг input байрлана — paste, физик гар, дэлгэц уншигч хэвийн ажиллана.
 * Утасны өөрийн гар гарахгүй (`inputMode="none"`), оронд нь `NumPad` ашиглана.
 */
export function PinInput({ id, value, onChange, onFocus, onBlur, ref, errorId, readOnly = false, autoFocus = false }: PinInputProps) {
  const activeIndex = Math.min(value.length, PIN_LENGTH - 1)

  return (
    <div className="group relative mx-auto w-fit">
      <input
        id={id}
        ref={ref}
        type="password"
        inputMode="none"
        autoComplete="off"
        value={value}
        readOnly={readOnly}
        autoFocus={autoFocus}
        aria-invalid={errorId !== undefined}
        aria-describedby={errorId}
        onChange={(e) => onChange(toDigits(e.target.value).slice(0, PIN_LENGTH))}
        onFocus={onFocus}
        onBlur={onBlur}
        onSelect={(e) => {
          // Курсор харагдахгүй тул үргэлж төгсгөлд нь байлгана.
          const input = e.currentTarget
          const end = input.value.length
          if (input.selectionStart !== end) input.setSelectionRange(end, end)
        }}
        className="absolute inset-0 z-10 size-full scroll-mt-24 scroll-mb-80 cursor-text text-base opacity-0"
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
