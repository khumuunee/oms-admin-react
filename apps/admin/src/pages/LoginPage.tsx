import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { formatPhone } from '@oms/shared/lib/phone'
import { AuthLayout } from '@oms/ui/templates/AuthLayout'
import { LoginPhoneForm } from '@/components/organisms/LoginPhoneForm'
import { LoginPinForm } from '@/components/organisms/LoginPinForm'
import { useSession } from '@/hooks/useAuth'
import { useBackPath } from '@/hooks/useBackPath'
import { LOGIN_TEXT } from '@/lib/authMessages'
import { getRememberedPhone } from '@/lib/rememberedPhone'

export default function LoginPage() {
  const session = useSession()
  const nextPath = useBackPath()
  const [phone, setPhone] = useState(getRememberedPhone)
  const [remember, setRemember] = useState(phone !== '')
  const [phonePadOpen, setPhonePadOpen] = useState(false)
  const [step, setStep] = useState<'phone' | 'pin'>('phone')

  if (session) return <Navigate to={nextPath} replace />

  if (step === 'pin') {
    return (
      <AuthLayout
        tagline={LOGIN_TEXT.tagline}
        title={LOGIN_TEXT.pinTitle}
        compact
        description={
          <>
            <span className="font-semibold text-slate-900">{formatPhone(phone)}</span> {LOGIN_TEXT.pinDescription}
          </>
        }
      >
        <LoginPinForm phone={phone} remember={remember} onChangePhone={() => setStep('phone')} />
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      tagline={LOGIN_TEXT.tagline}
      title={LOGIN_TEXT.phoneTitle}
      description={LOGIN_TEXT.phoneDescription}
      compact={phonePadOpen}
    >
      <LoginPhoneForm
        phone={phone}
        onPhoneChange={setPhone}
        remember={remember}
        onRememberChange={setRemember}
        padOpen={phonePadOpen}
        onPadOpenChange={setPhonePadOpen}
        onVerified={() => setStep('pin')}
      />
    </AuthLayout>
  )
}
