import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { LoginPhoneForm } from '@/components/organisms/LoginPhoneForm'
import { LoginPinForm } from '@/components/organisms/LoginPinForm'
import { AuthLayout } from '@/components/templates/AuthLayout'
import { useSession } from '@/hooks/useAuth'
import { useBackPath } from '@/hooks/useBackPath'
import { LOGIN_TEXT } from '@/lib/authMessages'
import { formatPhone } from '@/lib/phone'

export default function LoginPage() {
  const session = useSession()
  const nextPath = useBackPath()
  const [phone, setPhone] = useState('')
  const [step, setStep] = useState<'phone' | 'pin'>('phone')

  if (session) return <Navigate to={nextPath} replace />

  if (step === 'pin') {
    return (
      <AuthLayout
        brand={LOGIN_TEXT.brand}
        title={LOGIN_TEXT.pinTitle}
        description={
          <>
            <span className="font-semibold text-slate-900">{formatPhone(phone)}</span> {LOGIN_TEXT.pinDescription}
          </>
        }
      >
        <LoginPinForm phone={phone} onChangePhone={() => setStep('phone')} />
      </AuthLayout>
    )
  }

  return (
    <AuthLayout brand={LOGIN_TEXT.brand} title={LOGIN_TEXT.phoneTitle} description={LOGIN_TEXT.phoneDescription}>
      <LoginPhoneForm phone={phone} onPhoneChange={setPhone} onVerified={() => setStep('pin')} />
    </AuthLayout>
  )
}
