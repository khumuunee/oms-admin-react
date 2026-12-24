import { CircleCheck, CircleX, Clock, Phone, type LucideIcon } from 'lucide-react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { formatAccessCode } from '@oms/shared/lib/accessRequests'
import { formatDateTime } from '@oms/shared/lib/format'
import { formatPhone, toFullPhone } from '@oms/shared/lib/phone'
import type { CustomerRequestStatus } from '@oms/shared/types/customerRequest'
import { Button } from '@oms/ui/atoms/Button'
import { buttonClasses } from '@oms/ui/lib/styles'
import { FieldError } from '@oms/ui/molecules/FieldError'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AuthLayout } from '@oms/ui/templates/AuthLayout'
import { useAccessRequest, useSubmitAccessRequest } from '@/hooks/useAccessRequest'
import { useSession } from '@/hooks/useAuth'
import { ACCESS_REQUEST_TEXT as T, REQUEST_STATUS_TITLES, REQUEST_TYPE_LABELS } from '@/lib/accessRequestMessages'
import { LOGIN_TEXT, getAuthErrorText } from '@/lib/authMessages'
import { ADMIN_PHONE } from '@/lib/contact'
import { loginPath, orderListPath, registerPath } from '@/lib/navigation'
import type { AccessRequest, PhoneLocationState } from '@/types/auth'

const statusStyles: Record<CustomerRequestStatus, { icon: LucideIcon; className: string }> = {
  new: { icon: Clock, className: 'bg-amber-100 text-amber-700' },
  approved: { icon: CircleCheck, className: 'bg-emerald-100 text-emerald-700' },
  returned: { icon: CircleX, className: 'bg-red-50 text-red-600' },
  expired: { icon: Clock, className: 'bg-slate-100 text-slate-500' },
  cancelled: { icon: CircleX, className: 'bg-slate-100 text-slate-500' },
}

function getMessage({ status, code, returnReason }: AccessRequest): string {
  if (status === 'new') return code ? T.callWithCode : T.call
  if (status === 'returned') return `${T.returnReason} ${returnReason ?? ''}`
  return T[status]
}

/** Энэ төхөөрөмжийн хүсэлтийн төлөв; шаардлагатай бол админд хэлэх код. Дугаар router state-ээс ирж, reload-д үлдэнэ. */
export default function AccessRequestPage() {
  const session = useSession()
  const navigate = useNavigate()
  const { state } = useLocation()
  const phone = (state as PhoneLocationState | null)?.phone ?? ''
  const { data: request, isError } = useAccessRequest(phone)
  const submitRequest = useSubmitAccessRequest()

  if (session) return <Navigate to={orderListPath} replace />
  if (phone === '' || request === null) return <Navigate to={loginPath} replace />

  const phoneState = { phone } satisfies PhoneLocationState
  const goToLogin = () => navigate(loginPath, { replace: true, state: phoneState })

  if (!request) {
    return (
      <AuthLayout tagline={LOGIN_TEXT.tagline} title={formatPhone(phone)} description={null}>
        <StatusMessage tone={isError ? 'error' : 'muted'}>{isError ? T.loadError : T.loading}</StatusMessage>
        <Button variant="soft" onClick={goToLogin} className="w-full">
          {T.backToLogin}
        </Button>
      </AuthLayout>
    )
  }

  const { type, status, code, expiresAt } = request
  const { icon: Icon, className: iconClassName } = statusStyles[status]
  const isActive = status === 'new'
  // Код байхгүй хүсэлтийг хянагдаж байхад нь дахин илгээх шаардлагагүй.
  const canResend = status !== 'approved' && (!isActive || code !== undefined)

  const resend = () => {
    // Бүртгүүлэх мэдээллээ засаж илгээх боломжтой байхаар форм руу буцаана.
    if (type === 'register') navigate(registerPath, { state: phoneState })
    else submitRequest.mutate({ phone, type, renew: true })
  }

  return (
    <AuthLayout
      tagline={LOGIN_TEXT.tagline}
      title={REQUEST_STATUS_TITLES[status]}
      description={
        <>
          <span className="font-semibold text-slate-900">{formatPhone(phone)}</span> • {REQUEST_TYPE_LABELS[type]}
        </>
      }
    >
      <div role="status" className="flex flex-col items-center gap-3 text-center">
        <span className={`flex size-14 items-center justify-center rounded-full ${iconClassName}`}>
          <Icon size={28} aria-hidden="true" />
        </span>
        <p className="text-sm break-words text-slate-600">{getMessage(request)}</p>
        {code && (
          <div className="flex w-full flex-col gap-1 rounded-xl bg-slate-100 p-3">
            <span className="text-xs font-medium text-slate-500">{T.codeLabel}</span>
            <span aria-label={code.split('').join(' ')} className="text-3xl font-bold tracking-widest text-slate-900 tabular-nums">
              {formatAccessCode(code)}
            </span>
            <span className="text-xs text-slate-500">{T.codeWarning}</span>
          </div>
        )}
        {isActive && (
          <>
            <p className="text-sm text-slate-600">{T.sameDevice}</p>
            <p className="text-xs text-slate-500 tabular-nums">
              {T.expiresAt} {formatDateTime(expiresAt)}
            </p>
          </>
        )}
      </div>

      <div className="flex flex-col gap-2 text-center">
        <FieldError id="access-request-error">{getAuthErrorText(submitRequest.error)}</FieldError>
        {isActive && ADMIN_PHONE && (
          <a href={`tel:${toFullPhone(ADMIN_PHONE).replace(/[^\d+]/g, '')}`} className={`${buttonClasses('primary')} h-12 w-full`}>
            <Phone size={18} aria-hidden="true" />
            {T.callAdmin}
          </a>
        )}
        {status === 'approved' && (
          <Button onClick={goToLogin} className="h-12 w-full">
            {T.login}
          </Button>
        )}
        {canResend && (
          <Button
            variant={isActive ? 'soft' : 'primary'}
            onClick={resend}
            disabled={submitRequest.isPending}
            className={`w-full disabled:opacity-60 ${isActive ? '' : 'h-12'}`}
          >
            {submitRequest.isPending ? T.submitting : isActive ? T.renew : T.resend}
          </Button>
        )}
        {status !== 'approved' && (
          <Button variant="soft" onClick={goToLogin} disabled={submitRequest.isPending} className="w-full">
            {T.backToLogin}
          </Button>
        )}
      </div>
    </AuthLayout>
  )
}
