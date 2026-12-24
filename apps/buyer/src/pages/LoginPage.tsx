import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { formatPhone } from '@oms/shared/lib/phone'
import { AuthLayout } from '@oms/ui/templates/AuthLayout'
import { CreatePinForm } from '@/components/organisms/CreatePinForm'
import { LoginPhoneForm } from '@/components/organisms/LoginPhoneForm'
import { LoginPinForm } from '@/components/organisms/LoginPinForm'
import { useSessionState } from '@/hooks/useAuth'
import { AUTH_ERROR_TEXT, CREATE_PIN_TEXT, LOGIN_TEXT } from '@/lib/authMessages'
import { orderListPath } from '@/lib/navigation'
import { getRememberedPhone } from '@/lib/rememberedPhone'
import type { PhoneLocationState, VerifiedPhone } from '@/types/auth'

export default function LoginPage() {
  const { session, endReason } = useSessionState()
  const { state } = useLocation()
  const [phone, setPhone] = useState(() => (state as PhoneLocationState | null)?.phone || getRememberedPhone())
  const [remember, setRemember] = useState(() => getRememberedPhone() !== '')
  const [phonePadOpen, setPhonePadOpen] = useState(false)
  const [verified, setVerified] = useState<VerifiedPhone | null>(null)

  if (session) return <Navigate to={orderListPath} replace />

  if (verified?.status === 'active') {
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
        <LoginPinForm phone={phone} remember={remember} request={verified.request} onChangePhone={() => setVerified(null)} />
      </AuthLayout>
    )
  }

  if (verified?.status === 'pin-required') {
    return (
      <AuthLayout
        tagline={LOGIN_TEXT.tagline}
        title={CREATE_PIN_TEXT.title}
        compact
        description={
          <>
            <span className="font-semibold text-slate-900">{formatPhone(phone)}</span> {CREATE_PIN_TEXT.description}
          </>
        }
      >
        <CreatePinForm phone={phone} remember={remember} onChangePhone={() => setVerified(null)} />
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
      {endReason && (
        <p role="alert" className="rounded-xl bg-amber-50 px-3 py-2 text-center text-sm text-amber-950">
          {AUTH_ERROR_TEXT[endReason]}
        </p>
      )}
      <LoginPhoneForm
        phone={phone}
        onPhoneChange={setPhone}
        remember={remember}
        onRememberChange={setRemember}
        padOpen={phonePadOpen}
        onPadOpenChange={setPhonePadOpen}
        onVerified={setVerified}
      />
    </AuthLayout>
  )
}
