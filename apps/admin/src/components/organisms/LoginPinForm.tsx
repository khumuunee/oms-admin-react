import { useRef, useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { FieldError } from '@/components/molecules/FieldError'
import { PinInput } from '@/components/molecules/PinInput'
import { NumPad } from '@/components/organisms/NumPad'
import { useLogin } from '@/hooks/useAuth'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { PIN_LENGTH } from '@/lib/pin'

export interface LoginPinFormProps {
  phone: string
  remember: boolean
  onChangePhone: () => void
}

/** 4 дэх цифр дээр автоматаар шалгана. Амжилттай бол `LoginPage` өөрөө дараагийн хуудас руу шилжинэ. */
export function LoginPinForm({ phone, remember, onChangePhone }: LoginPinFormProps) {
  const [pin, setPin] = useState('')
  const [padOpen, setPadOpen] = useState(true)
  const inputRef = useRef<HTMLInputElement>(null)
  const login = useLogin()
  const error = getAuthErrorText(login.error)

  const changePin = (value: string) => {
    if (login.isPending) return
    login.reset()
    setPin(value)
    if (value.length === PIN_LENGTH) {
      login.mutate({ phone, pin: value, remember }, { onError: () => setPin('') })
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 text-center">
        <label htmlFor="login-pin" className="sr-only">
          {LOGIN_TEXT.pinLabel}
        </label>
        <PinInput
          id="login-pin"
          ref={inputRef}
          value={pin}
          onChange={changePin}
          onFocus={() => setPadOpen(true)}
          onBlur={() => setPadOpen(false)}
          errorId={error ? 'login-pin-error' : undefined}
          readOnly={login.isPending}
          autoFocus
        />
        <FieldError id="login-pin-error">{error}</FieldError>
        {login.isPending && (
          <p role="status" className="text-sm text-slate-500">
            {LOGIN_TEXT.checking}
          </p>
        )}
      </div>
      <Button variant="soft" onClick={onChangePhone} disabled={login.isPending} className="w-full">
        {LOGIN_TEXT.changePhone}
      </Button>
      <p className="text-center text-xs text-slate-500">{LOGIN_TEXT.forgotPin}</p>

      <NumPad
        open={padOpen}
        onDigit={(digit) => changePin(pin + digit)}
        onDelete={() => changePin(pin.slice(0, -1))}
        onClose={() => inputRef.current?.blur()}
      />
    </div>
  )
}
