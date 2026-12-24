import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PIN_LENGTH } from '@oms/shared/lib/pin'
import { Button } from '@oms/ui/atoms/Button'
import { FieldError } from '@oms/ui/molecules/FieldError'
import { PinInput } from '@oms/ui/molecules/PinInput'
import { ConfirmDialog } from '@oms/ui/organisms/ConfirmDialog'
import { NumPad } from '@oms/ui/organisms/NumPad'
import { useSubmitAccessRequest } from '@/hooks/useAccessRequest'
import { useLogin } from '@/hooks/useAuth'
import { REQUEST_STATUS_TITLES, REQUEST_TYPE_LABELS } from '@/lib/accessRequestMessages'
import { isAuthError } from '@/lib/authError'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { accessRequestPath } from '@/lib/navigation'
import type { AccessRequest, AccessRequestInput, PhoneLocationState } from '@/types/auth'

export interface LoginPinFormProps {
  phone: string
  remember: boolean
  /** Энэ төхөөрөмжөөс илгээсэн, хянагдаж буй эсвэл буцаагдсан PIN хүсэлт */
  request?: AccessRequest
  onChangePhone: () => void
}

/** 4 дэх цифр дээр автоматаар шалгана. Амжилттай бол `LoginPage` өөрөө дараагийн хуудас руу шилжинэ. */
export function LoginPinForm({ phone, remember, request, onChangePhone }: LoginPinFormProps) {
  const [pin, setPin] = useState('')
  const [padOpen, setPadOpen] = useState(true)
  const inputRef = useRef<HTMLInputElement>(null)
  const login = useLogin()
  const [confirmingReset, setConfirmingReset] = useState(false)
  const navigate = useNavigate()
  const submitRequest = useSubmitAccessRequest()
  const isPending = login.isPending || submitRequest.isPending
  const isLocked = isAuthError(login.error, 'locked')
  const error = getAuthErrorText(submitRequest.error ?? login.error)

  const goToRequest = () => navigate(accessRequestPath, { state: { phone } satisfies PhoneLocationState })

  const sendRequest = (type: AccessRequestInput['type']) => {
    setConfirmingReset(false)
    submitRequest.mutate({ phone, type }, { onSuccess: goToRequest })
  }

  const changePin = (value: string) => {
    if (isPending) return
    login.reset()
    submitRequest.reset()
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
          readOnly={isPending}
          autoFocus
        />
        <FieldError id="login-pin-error">{error}</FieldError>
        {isPending && (
          <p role="status" className="text-sm text-slate-500">
            {login.isPending ? LOGIN_TEXT.checking : LOGIN_TEXT.sendingRequest}
          </p>
        )}
      </div>
      {request && (
        <p className="rounded-xl bg-amber-50 px-3 py-2 text-center text-xs text-amber-950">
          {REQUEST_TYPE_LABELS[request.type]}: {REQUEST_STATUS_TITLES[request.status]}.{' '}
          <button type="button" onClick={goToRequest} className="cursor-pointer font-semibold underline underline-offset-2">
            {LOGIN_TEXT.viewRequest}
          </button>
        </p>
      )}
      {isLocked && (
        <Button onClick={() => sendRequest('pin-unblock')} disabled={isPending} className="w-full disabled:opacity-60">
          {LOGIN_TEXT.unblock}
        </Button>
      )}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="soft" onClick={onChangePhone} disabled={isPending}>
          {LOGIN_TEXT.changePhone}
        </Button>
        <Button variant="soft" onClick={() => setConfirmingReset(true)} disabled={isPending} className="text-xs">
          {LOGIN_TEXT.forgotPin}
        </Button>
      </div>

      <NumPad
        open={padOpen}
        onDigit={(digit) => changePin(pin + digit)}
        onDelete={() => changePin(pin.slice(0, -1))}
        onClose={() => inputRef.current?.blur()}
      />

      <ConfirmDialog
        open={confirmingReset}
        title={LOGIN_TEXT.resetTitle}
        description={LOGIN_TEXT.resetQuestion}
        confirmLabel={LOGIN_TEXT.sendRequest}
        cancelLabel={LOGIN_TEXT.cancel}
        onConfirm={() => sendRequest('pin-reset')}
        onCancel={() => setConfirmingReset(false)}
      />
    </div>
  )
}
