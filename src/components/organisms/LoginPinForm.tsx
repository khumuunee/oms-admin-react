import { useState, type FormEvent } from 'react'
import { Button } from '@/components/atoms/Button'
import { FieldError } from '@/components/molecules/FieldError'
import { PinInput } from '@/components/molecules/PinInput'
import { useLogin } from '@/hooks/useAuth'
import { AuthError } from '@/lib/authError'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { PIN_LENGTH } from '@/lib/pin'

export interface LoginPinFormProps {
  phone: string
  remember: boolean
  onChangePhone: () => void
}

/** Амжилттай бол session үүсч, `LoginPage` өөрөө дараагийн хуудас руу шилжинэ. */
export function LoginPinForm({ phone, remember, onChangePhone }: LoginPinFormProps) {
  const [pin, setPin] = useState('')
  const login = useLogin()
  const error = getAuthErrorText(login.error)

  const submit = (value: string) => {
    if (value.length !== PIN_LENGTH || login.isPending) return
    login.mutate(
      { phone, pin: value, remember },
      {
        // Сүлжээний алдаанд PIN-г үлдээж, товчоор дахин оролдох боломж өгнө.
        onError: (err) => {
          if (err instanceof AuthError) setPin('')
        },
      },
    )
  }

  const changePin = (value: string) => {
    login.reset()
    setPin(value)
    submit(value)
  }

  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault()
        submit(pin)
      }}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2 text-center">
        <label htmlFor="login-pin" className="sr-only">
          {LOGIN_TEXT.pinLabel}
        </label>
        <PinInput
          id="login-pin"
          value={pin}
          onChange={changePin}
          errorId={error ? 'login-pin-error' : undefined}
          readOnly={login.isPending}
          autoFocus
        />
        <FieldError id="login-pin-error">{error}</FieldError>
      </div>
      <Button type="submit" disabled={pin.length !== PIN_LENGTH || login.isPending} className="h-12 w-full disabled:opacity-60">
        {login.isPending ? LOGIN_TEXT.checking : LOGIN_TEXT.submit}
      </Button>
      <Button variant="secondary" onClick={onChangePhone} disabled={login.isPending} className="h-11 w-full">
        {LOGIN_TEXT.changePhone}
      </Button>
      <p className="text-center text-xs text-slate-500">{LOGIN_TEXT.forgotPin}</p>
    </form>
  )
}
