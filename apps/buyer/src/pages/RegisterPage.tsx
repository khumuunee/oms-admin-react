import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { EMPTY_CUSTOMER_INPUT } from '@oms/shared/lib/customers'
import { Button } from '@oms/ui/atoms/Button'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { CustomerForm } from '@oms/ui/organisms/CustomerForm'
import { AuthLayout } from '@oms/ui/templates/AuthLayout'
import { useSession } from '@/hooks/useAuth'
import { useMarkets, useSubmitRegistration } from '@/hooks/useAccessRequest'
import { AuthError } from '@/lib/authError'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { accessRequestPath, loginPath, orderListPath } from '@/lib/navigation'
import { REGISTER_TEXT as T } from '@/lib/accessRequestMessages'
import type { PhoneLocationState } from '@/types/auth'

const FORM_ID = 'register-form'

/** Admin-ы "Харилцагч нэмэх"-тэй ижил форм; админ баталсны дараа нэвтэрнэ. */
export default function RegisterPage() {
  const session = useSession()
  const navigate = useNavigate()
  const { state } = useLocation()
  const initialPhone = (state as PhoneLocationState | null)?.phone ?? ''
  const { data: markets, isError } = useMarkets()
  const registration = useSubmitRegistration()
  const isPhoneError = registration.error instanceof AuthError

  if (session) return <Navigate to={orderListPath} replace />

  const goToLogin = () =>
    navigate(loginPath, { replace: true, state: { phone: initialPhone } satisfies PhoneLocationState })

  return (
    <AuthLayout tagline={LOGIN_TEXT.tagline} title={T.title} description={T.description}>
      <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-950">{T.ownPhoneNotice}</p>
      {markets ? (
        <CustomerForm
          id={FORM_ID}
          initialValues={{ ...EMPTY_CUSTOMER_INPUT, phone: initialPhone }}
          markets={markets}
          phoneError={isPhoneError ? getAuthErrorText(registration.error) : undefined}
          // Илгээж байх үед reset хийвэл хариу нь алдагдана.
          onPhoneChange={() => {
            if (!registration.isPending) registration.reset()
          }}
          onSubmit={(input) => {
            if (!registration.isPending) {
              registration.mutate(input, {
                onSuccess: () =>
                  navigate(accessRequestPath, { replace: true, state: { phone: input.phone } satisfies PhoneLocationState }),
              })
            }
          }}
        />
      ) : (
        <StatusMessage tone={isError ? 'error' : 'muted'}>{isError ? T.loadError : T.loading}</StatusMessage>
      )}

      <div className="flex flex-col gap-2">
        {markets && (
          <Button type="submit" form={FORM_ID} disabled={registration.isPending} className="h-12 w-full disabled:opacity-60">
            {registration.isPending ? T.submitting : T.submit}
          </Button>
        )}
        <Button variant="soft" onClick={goToLogin} disabled={registration.isPending} className="w-full">
          {T.backToLogin}
        </Button>
      </div>

      <AlertDialog
        open={registration.isError && !isPhoneError}
        title={T.errorTitle}
        description={T.error}
        dismissLabel={T.errorDismiss}
        onClose={registration.reset}
      />
    </AuthLayout>
  )
}
