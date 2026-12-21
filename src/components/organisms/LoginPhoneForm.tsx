import { useRef, type FormEvent } from 'react'
import { Phone } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Checkbox } from '@/components/atoms/Checkbox'
import { Input } from '@/components/atoms/Input'
import { FieldError } from '@/components/molecules/FieldError'
import { FormField } from '@/components/molecules/FormField'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { NumPad } from '@/components/organisms/NumPad'
import { useCheckPhone } from '@/hooks/useAuth'
import { AuthError } from '@/lib/authError'
import { LOGIN_TEXT, REGISTER_INFO, getAuthErrorText } from '@/lib/authMessages'
import { PHONE_LENGTH, formatPhone, toLocalPhone } from '@/lib/phone'

export interface LoginPhoneFormProps {
  phone: string
  onPhoneChange: (phone: string) => void
  remember: boolean
  onRememberChange: (remember: boolean) => void
  padOpen: boolean
  onPadOpenChange: (open: boolean) => void
  /** Дугаар бүртгэлтэй нь батлагдсаны дараа */
  onVerified: () => void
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
  const error = getAuthErrorText(checkPhone.error)
  const isUnregistered = checkPhone.error instanceof AuthError && checkPhone.error.code === 'phone-not-found'
  // Бүртгэлгүй дугаарыг pop-up-аар, бусад алдааг талбарын доор харуулна.
  const fieldError = isUnregistered ? undefined : error

  const changePhone = (value: string) => {
    if (checkPhone.isPending) return
    const next = toLocalPhone(value)
    checkPhone.reset()
    onPhoneChange(next)
    // Бөглөж дуусмагц numpad хаагдаж, "Нэвтрэх" товч харагдана.
    if (next.length === PHONE_LENGTH && phone.length < PHONE_LENGTH) inputRef.current?.blur()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (phone.length !== PHONE_LENGTH || checkPhone.isPending) return
    inputRef.current?.blur()
    checkPhone.mutate(phone, { onSuccess: onVerified })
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
              readOnly={checkPhone.isPending}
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
              aria-describedby={fieldError ? 'login-phone-error' : undefined}
              className="scroll-mt-24 scroll-mb-80 pl-10"
            />
          </div>
          <FieldError id="login-phone-error">{fieldError}</FieldError>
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

        <NumPad
          open={padOpen}
          onDigit={(digit) => changePhone(phone + digit)}
          onDelete={() => changePhone(phone.slice(0, -1))}
          onClose={() => inputRef.current?.blur()}
        />
      </form>

      <AlertDialog
        open={isUnregistered}
        tone="warning"
        title={REGISTER_INFO.title}
        description={
          <>
            {error} {REGISTER_INFO.before}{' '}
            <a
              href={REGISTER_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 underline underline-offset-2 hover:text-blue-800"
            >
              {REGISTER_INFO.linkLabel}
            </a>{' '}
            {REGISTER_INFO.after}
          </>
        }
        dismissLabel={REGISTER_INFO.dismiss}
        onClose={checkPhone.reset}
      />
    </>
  )
}
