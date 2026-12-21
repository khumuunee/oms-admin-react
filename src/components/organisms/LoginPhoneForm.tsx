import type { FormEvent } from 'react'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { FieldError } from '@/components/molecules/FieldError'
import { FormField } from '@/components/molecules/FormField'
import { useCheckPhone } from '@/hooks/useAuth'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { PHONE_LENGTH, formatPhone, toLocalPhone } from '@/lib/phone'

export interface LoginPhoneFormProps {
  phone: string
  onPhoneChange: (phone: string) => void
  /** Дугаар бүртгэлтэй нь батлагдсаны дараа */
  onVerified: () => void
}

export function LoginPhoneForm({ phone, onPhoneChange, onVerified }: LoginPhoneFormProps) {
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
        />
        <FieldError id="login-phone-error">{error}</FieldError>
      </FormField>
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
