import type { FormEvent } from 'react'
import { Phone } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Checkbox } from '@/components/atoms/Checkbox'
import { Input } from '@/components/atoms/Input'
import { FieldError } from '@/components/molecules/FieldError'
import { FormField } from '@/components/molecules/FormField'
import { useCheckPhone } from '@/hooks/useAuth'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { PHONE_LENGTH, formatPhone, toLocalPhone } from '@/lib/phone'

export interface LoginPhoneFormProps {
  phone: string
  onPhoneChange: (phone: string) => void
  remember: boolean
  onRememberChange: (remember: boolean) => void
  /** Дугаар бүртгэлтэй нь батлагдсаны дараа */
  onVerified: () => void
}

export function LoginPhoneForm({ phone, onPhoneChange, remember, onRememberChange, onVerified }: LoginPhoneFormProps) {
  const checkPhone = useCheckPhone()
  const error = getAuthErrorText(checkPhone.error)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (phone.length !== PHONE_LENGTH || checkPhone.isPending) return
    checkPhone.mutate(phone, { onSuccess: onVerified })
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <FormField label={LOGIN_TEXT.phoneLabel} htmlFor="login-phone">
        <div className="relative">
          <Phone size={18} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
          <Input
            id="login-phone"
            type="tel"
            autoComplete="tel-national"
            placeholder={LOGIN_TEXT.phonePlaceholder}
            value={formatPhone(phone)}
            readOnly={checkPhone.isPending}
            onChange={(e) => {
              checkPhone.reset()
              onPhoneChange(toLocalPhone(e.target.value))
            }}
            autoFocus
            aria-invalid={error !== undefined}
            aria-describedby={error ? 'login-phone-error' : undefined}
            className="pl-10"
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
        disabled={phone.length !== PHONE_LENGTH || checkPhone.isPending}
        className="h-12 w-full disabled:opacity-60"
      >
        {checkPhone.isPending ? LOGIN_TEXT.checking : LOGIN_TEXT.submit}
      </Button>
    </form>
  )
}
