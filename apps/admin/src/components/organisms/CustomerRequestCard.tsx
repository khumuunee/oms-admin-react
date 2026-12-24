import { KeyRound, LockOpen, MonitorSmartphone, UserPlus, type LucideIcon } from 'lucide-react'
import { formatDateTime } from '@oms/shared/lib/format'
import type { CustomerRequest, CustomerRequestStatus, CustomerRequestType } from '@oms/shared/types/customerRequest'
import { Button } from '@oms/ui/atoms/Button'
import { CustomerRequestStatusBadge } from '@/components/molecules/CustomerRequestStatusBadge'
import { CUSTOMER_REQUEST_TEXT as T } from '@/lib/customerMessages'
import { REQUEST_TYPE_LABELS } from '@/lib/customerRequests'
import { getCustomerLabel, isCustomerComplete } from '@/lib/customers'

export interface CustomerRequestCardProps {
  request: CustomerRequest
  onApprove: () => void
  onReturn: () => void
  /** Энэ хүсэлтийг баталж байна */
  isApproving?: boolean
  /** Аль нэг хүсэлтийг хадгалж байх үед товчнууд идэвхгүй */
  disabled?: boolean
  /** Энэ дугаараас ирсэн шийдвэрлээгүй хүсэлтийн тоо (энэ хүсэлтийг оролцуулаад) */
  pendingCount?: number
  className?: string
}

const typeIcons: Record<CustomerRequestType, LucideIcon> = {
  register: UserPlus,
  device: MonitorSmartphone,
  'pin-reset': KeyRound,
  'pin-unblock': LockOpen,
}

const resolvedAtLabels: Partial<Record<CustomerRequestStatus, string>> = {
  approved: T.approvedAt,
  returned: T.returnedAt,
}

/** Харилцагчийн хүсэлтийн карт: төрөл, төлөв, утас; шинэ бол батлах / буцаах товчтой. */
export function CustomerRequestCard({
  request,
  onApprove,
  onReturn,
  isApproving = false,
  disabled = false,
  pendingCount = 1,
  className = '',
}: CustomerRequestCardProps) {
  const { type, status, phone, customer, registration, createdAt, expiresAt, resolvedAt, resolvedBy, requiresCode, returnReason } = request
  const Icon = typeIcons[type]
  const details = customer ?? registration

  return (
    <article
      className={`flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
    >
      <header className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
          <Icon size={20} aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="text-[15px] leading-5 font-semibold text-slate-900">{REQUEST_TYPE_LABELS[type]}</h2>
          <time dateTime={createdAt} className="text-xs text-slate-500 tabular-nums">
            {formatDateTime(createdAt)}
          </time>
        </div>
        <CustomerRequestStatusBadge status={status} />
      </header>

      <div className="flex flex-col gap-1 border-t border-slate-200 pt-3">
        <p className="text-sm font-semibold text-slate-900 tabular-nums">{phone}</p>
        {details && isCustomerComplete(details) && (
          <p className="text-xs break-words text-slate-500">
            {getCustomerLabel(details)} • {details.contactName}
          </p>
        )}
        {registration?.extraPhone && (
          <p className="text-xs text-slate-500 tabular-nums">
            {T.extraPhone}: {registration.extraPhone}
          </p>
        )}
      </div>

      {returnReason && (
        <div className="flex flex-col gap-1 rounded-lg bg-red-50 p-2 text-red-800">
          <span className="text-xs font-medium">{T.returnReason}</span>
          <p className="text-sm break-words">{returnReason}</p>
        </div>
      )}

      {resolvedAt && (
        <p className="text-xs text-slate-500 tabular-nums">
          {resolvedAtLabels[status] ?? T.cancelledAt}: {formatDateTime(resolvedAt)}
          {resolvedBy && ` • ${resolvedBy}`}
        </p>
      )}

      {status === 'new' && (
        <p className="text-xs text-slate-500 tabular-nums">
          {T.expiresAt}: {formatDateTime(expiresAt)}
          {requiresCode && ` • ${T.requiresCode}`}
        </p>
      )}

      {status === 'new' && pendingCount > 1 && (
        <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-950">
          {T.duplicatePrefix} {pendingCount} {T.duplicateSuffix}
        </p>
      )}

      {status === 'new' && (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={onReturn} disabled={disabled} className="disabled:opacity-60">
            {T.return}
          </Button>
          <Button variant="tonal" onClick={onApprove} disabled={disabled} className="disabled:opacity-60">
            {isApproving ? T.approving : T.approve}
          </Button>
        </div>
      )}
    </article>
  )
}
