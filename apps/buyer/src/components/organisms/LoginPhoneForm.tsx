import { useRef, type FormEvent } from 'react'
import { Phone } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { PHONE_LENGTH, formatPhone, toLocalPhone } from '@oms/shared/lib/phone'
import { Button } from '@oms/ui/atoms/Button'
import { Checkbox } from '@oms/ui/atoms/Checkbox'
import { Input } from '@oms/ui/atoms/Input'
import { FieldError } from '@oms/ui/molecules/FieldError'
import { FormField } from '@oms/ui/molecules/FormField'
import { ConfirmDialog } from '@oms/ui/organisms/ConfirmDialog'
import { NumPad } from '@oms/ui/organisms/NumPad'
import { useSubmitAccessRequest } from '@/hooks/useAccessRequest'
import { useCheckPhone } from '@/hooks/useAuth'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { accessRequestPath, registerPath } from '@/lib/navigation'
import { PHONE_STATUS_TEXT } from '@/lib/accessRequestMessages'
import type { AccessRequestInput, PhoneLocationState, VerifiedPhone } from '@/types/auth'

export interface LoginPhoneFormProps {
  phone: string
  onPhoneChange: (phone: string) => void
  remember: boolean
  onRememberChange: (remember: boolean) => void
  padOpen: boolean
  onPadOpenChange: (open: boolean) => void
  /** Энэ төхөөрөмж зөвшөөрөгдсөн үед */
  onVerified: (result: VerifiedPhone) => void
}

export function LoginPhoneForm({
  phone,
  onPhoneChange,
  remember,
  onRememberChange,
  padOpen,
  onPadOpenChange,
  onVerified,
}: LoginPhoneFormProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const checkPhone = useCheckPhone()
  const submitRequest = useSubmitAccessRequest()
  const isPending = checkPhone.isPending || submitRequest.isPending
  const error = getAuthErrorText(checkPhone.error ?? submitRequest.error)
  // Нэвтрэх боломжгүй төлөвийг pop-up-аар, алдааг талбарын доор харуулна.
  const result = checkPhone.data
  const navigate = useNavigate()
  const phoneState = { phone } satisfies PhoneLocationState
  const goToRegister = () => navigate(registerPath, { state: phoneState })
  const goToRequest = () => navigate(accessRequestPath, { state: phoneState })

  const sendRequest = (type: AccessRequestInput['type']) => {
    checkPhone.reset()
    submitRequest.mutate({ phone, type }, { onSuccess: goToRequest })
  }

  const changePhone = (value: string) => {
    if (isPending) return
    const next = toLocalPhone(value)
    checkPhone.reset()
    submitRequest.reset()
    onPhoneChange(next)
    // Бөглөж дуусмагц numpad хаагдаж, "Нэвтрэх" товч харагдана.
    if (next.length === PHONE_LENGTH && phone.length < PHONE_LENGTH) inputRef.current?.blur()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (phone.length !== PHONE_LENGTH || isPending) return
    inputRef.current?.blur()
    submitRequest.reset()
    checkPhone.mutate(phone, {
      onSuccess: (status) => {
        if (status.status === 'active' || status.status === 'pin-required') onVerified(status)
        else if (status.status === 'request') goToRequest()
      },
    })
  }

  return (
    <>
      <form
        onSubmit={submit}
        // Checkbox, товч дарах үед numpad хаагдаж хуудас шилжээд даралт алдагдахаас сэргийлнэ.
        onMouseDown={(e) => {
          if (e.target !== inputRef.current) e.preventDefault()
        }}
        className="flex flex-col gap-4"
      >
        <FormField label={LOGIN_TEXT.phoneLabel} htmlFor="login-phone">
          <div className="relative">
            <Phone size={18} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              id="login-phone"
              ref={inputRef}
              type="tel"
              inputMode="none"
              autoComplete="tel-national"
              placeholder={LOGIN_TEXT.phonePlaceholder}
              value={formatPhone(phone)}
              readOnly={isPending}
              onChange={(e) => changePhone(e.target.value)}
              onFocus={() => onPadOpenChange(true)}
              onBlur={() => onPadOpenChange(false)}
              onSelect={(e) => {
                // Numpad төгсгөлд нь бичдэг тул курсорыг тэнд байлгана (текст сонгосон бол хөндөхгүй).
                const input = e.currentTarget
                const end = input.value.length
                if (input.selectionStart === input.selectionEnd && input.selectionEnd !== end) input.setSelectionRange(end, end)
              }}
              aria-invalid={error !== undefined}
              aria-describedby={error ? 'login-phone-error' : undefined}
              className="scroll-mt-24 scroll-mb-80 pl-10"
            />
          </div>
          <FieldError id="login-phone-error">{error}</FieldError>
        </FormField>
        <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-700">
          <Checkbox checked={remember} onChange={(e) => onRememberChange(e.target.checked)} />
          {LOGIN_TEXT.remember}
        </label>
        <Button
          type="submit"
          disabled={phone.length !== PHONE_LENGTH || isPending}
          className="h-12 w-full disabled:opacity-60"
        >
          {submitRequest.isPending ? LOGIN_TEXT.sendingRequest : checkPhone.isPending ? LOGIN_TEXT.checking : LOGIN_TEXT.submit}
        </Button>
        <p className="text-center text-sm text-slate-500">
          {LOGIN_TEXT.registerQuestion}{' '}
          <Link
            to={registerPath}
            state={phoneState}
            className="font-semibold text-blue-600 underline underline-offset-2 hover:text-blue-800"
          >
            {LOGIN_TEXT.register}
          </Link>
        </p>

        <NumPad
          open={padOpen}
          onDigit={(digit) => changePhone(phone + digit)}
          onDelete={() => changePhone(phone.slice(0, -1))}
          onClose={() => inputRef.current?.blur()}
        />
      </form>

      <ConfirmDialog
        open={result?.status === 'not-found'}
        title={PHONE_STATUS_TEXT.notFoundTitle}
        description={
          <>
            <span className="font-semibold text-slate-900">{formatPhone(phone)}</span> {PHONE_STATUS_TEXT.notFound}
          </>
        }
        confirmLabel={PHONE_STATUS_TEXT.register}
        cancelLabel={PHONE_STATUS_TEXT.cancel}
        onConfirm={goToRegister}
        onCancel={checkPhone.reset}
      />
      <ConfirmDialog
        open={result?.status === 'device-unknown'}
        title={PHONE_STATUS_TEXT.deviceTitle}
        description={
          <>
            <span className="font-semibold text-slate-900">{formatPhone(phone)}</span> {PHONE_STATUS_TEXT.device}
            {result?.status === 'device-unknown' && result.canResetPin && (
              <button
                type="button"
                onClick={() => sendRequest('pin-reset')}
                className="mt-3 block cursor-pointer font-semibold text-blue-600 underline underline-offset-2 hover:text-blue-800"
              >
                {PHONE_STATUS_TEXT.forgotPin}
              </button>
            )}
          </>
        }
        confirmLabel={PHONE_STATUS_TEXT.send}
        cancelLabel={PHONE_STATUS_TEXT.cancel}
        onConfirm={() => sendRequest('device')}
        onCancel={checkPhone.reset}
      />
    </>
  )
}
