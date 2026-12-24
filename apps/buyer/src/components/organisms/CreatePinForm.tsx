import { useRef, useState } from 'react'
import { PIN_LENGTH } from '@oms/shared/lib/pin'
import { Button } from '@oms/ui/atoms/Button'
import { FieldError } from '@oms/ui/molecules/FieldError'
import { PinInput } from '@oms/ui/molecules/PinInput'
import { NumPad } from '@oms/ui/organisms/NumPad'
import { useCreatePin } from '@/hooks/useAuth'
import { CREATE_PIN_TEXT, LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'

export interface CreatePinFormProps {
  phone: string
  remember: boolean
  onChangePhone: () => void
}

/** Анхны PIN: оруулаад, давтана. Амжилттай бол шууд нэвтэрч, `LoginPage` дараагийн хуудас руу шилжинэ. */
export function CreatePinForm({ phone, remember, onChangePhone }: CreatePinFormProps) {
  /** Эхний удаа бүтэн оруулсан код; `null` бол эхний алхам */
  const [firstPin, setFirstPin] = useState<string | null>(null)
  const [pin, setPin] = useState('')
  const [isMismatch, setIsMismatch] = useState(false)
  const [padOpen, setPadOpen] = useState(true)
  const inputRef = useRef<HTMLInputElement>(null)
  const createPin = useCreatePin()
  const error = isMismatch ? CREATE_PIN_TEXT.mismatch : getAuthErrorText(createPin.error)

  const restart = () => {
    setFirstPin(null)
    setPin('')
  }

  const changePin = (input: string) => {
    if (createPin.isPending) return
    const value = input.slice(0, PIN_LENGTH)
    createPin.reset()
    setIsMismatch(false)
    setPin(value)
    if (value.length !== PIN_LENGTH) return

    if (firstPin === null) {
      setFirstPin(value)
      setPin('')
    } else if (value !== firstPin) {
      setIsMismatch(true)
      restart()
    } else {
      createPin.mutate({ phone, pin: value, remember }, { onError: restart })
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 text-center">
        <label htmlFor="create-pin" aria-live="polite" className="text-sm font-semibold text-slate-900">
          {firstPin === null ? CREATE_PIN_TEXT.newLabel : CREATE_PIN_TEXT.confirmLabel}
        </label>
        <PinInput
          id="create-pin"
          ref={inputRef}
          value={pin}
          onChange={changePin}
          onFocus={() => setPadOpen(true)}
          onBlur={() => setPadOpen(false)}
          errorId={error ? 'create-pin-error' : undefined}
          readOnly={createPin.isPending}
          autoFocus
        />
        <FieldError id="create-pin-error">{error}</FieldError>
        {createPin.isPending && (
          <p role="status" className="text-sm text-slate-500">
            {CREATE_PIN_TEXT.submitting}
          </p>
        )}
      </div>
      <Button variant="soft" onClick={onChangePhone} disabled={createPin.isPending} className="w-full">
        {LOGIN_TEXT.changePhone}
      </Button>

      <NumPad
        open={padOpen}
        onDigit={(digit) => changePin(pin + digit)}
        onDelete={() => changePin(pin.slice(0, -1))}
        onClose={() => inputRef.current?.blur()}
      />
    </div>
  )
}
