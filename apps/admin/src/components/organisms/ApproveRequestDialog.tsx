import { useId, useState } from 'react'
import { Phone, X } from 'lucide-react'
import { ACCESS_CODE_LENGTH } from '@oms/shared/lib/accessRequests'
import { formatDateTime, toDigits } from '@oms/shared/lib/format'
import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import { Button } from '@oms/ui/atoms/Button'
import { Checkbox } from '@oms/ui/atoms/Checkbox'
import { IconButton } from '@oms/ui/atoms/IconButton'
import { Input } from '@oms/ui/atoms/Input'
import { buttonClasses } from '@oms/ui/lib/styles'
import { FieldError } from '@oms/ui/molecules/FieldError'
import { FormField } from '@oms/ui/molecules/FormField'
import { Modal } from '@oms/ui/organisms/Modal'
import { APPROVE_REQUEST_TEXT as T, CUSTOMER_REQUEST_TEXT, REQUEST_APPROVE_TEXT } from '@/lib/customerMessages'
import type { RequestApproval } from '@/types/customerRequest'

export interface ApproveRequestDialogProps {
  /** `undefined` бол хаалттай */
  request?: CustomerRequest
  onSubmit: (approval: RequestApproval) => void
  onCancel: () => void
  isSubmitting?: boolean
  /** Серверээс ирсэн кодын алдаа */
  codeError?: string
  onCodeChange?: () => void
}

/** Утсаар ярьж, шаардлагатай бол харилцагчийн хэлсэн кодыг оруулж байж төхөөрөмж зөвшөөрөх хүсэлтийг батална. */
export function ApproveRequestDialog({ request, onCancel, ...rest }: ApproveRequestDialogProps) {
  return (
    <Modal open={request !== undefined} onClose={onCancel} labelledBy="approve-request-title">
      {/* Modal хаагдахад unmount болж код, checkbox цэвэрлэгдэнэ */}
      {request && <ApproveRequestForm request={request} onCancel={onCancel} {...rest} />}
    </Modal>
  )
}

function ApproveRequestForm({
  request,
  onSubmit,
  onCancel,
  isSubmitting = false,
  codeError,
  onCodeChange,
}: ApproveRequestDialogProps & { request: CustomerRequest }) {
  const [code, setCode] = useState('')
  const [phoneConfirmed, setPhoneConfirmed] = useState(false)
  const id = useId()
  const { phone, type, createdAt, requiresCode } = request
  const { title, description } = REQUEST_APPROVE_TEXT[type]
  const canSubmit = phoneConfirmed && (!requiresCode || code.length === ACCESS_CODE_LENGTH) && !isSubmitting

  return (
    <form
      className="flex flex-col gap-4 p-5"
      onSubmit={(e) => {
        e.preventDefault()
        if (canSubmit) onSubmit({ phoneConfirmed, code: requiresCode ? code : undefined })
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 id="approve-request-title" className="min-w-0 pt-2 text-lg leading-snug font-bold text-slate-900">
          {title}
        </h2>
        <IconButton icon={X} label={T.close} variant="muted" onClick={onCancel} />
      </div>

      <p className="text-sm text-slate-600">
        {phone} {description}
      </p>

      <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-100 p-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900 tabular-nums">{phone}</p>
          <p className="text-xs text-slate-500 tabular-nums">
            {T.sentAt} {formatDateTime(createdAt)}
          </p>
        </div>
        <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className={buttonClasses('tonal')}>
          <Phone size={16} aria-hidden="true" />
          {T.call}
        </a>
      </div>

      {requiresCode && (
        <FormField label={T.codeLabel} htmlFor={`${id}-code`} required>
          <Input
            id={`${id}-code`}
            value={code}
            onChange={(e) => {
              setCode(toDigits(e.target.value).slice(0, ACCESS_CODE_LENGTH))
              onCodeChange?.()
            }}
            inputMode="numeric"
            autoComplete="off"
            placeholder={T.codePlaceholder}
            readOnly={isSubmitting}
            aria-invalid={codeError !== undefined}
            aria-describedby={codeError ? `${id}-code-error` : undefined}
            className="tracking-widest tabular-nums"
          />
          <FieldError id={`${id}-code-error`}>{codeError}</FieldError>
        </FormField>
      )}

      <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
        <Checkbox checked={phoneConfirmed} onChange={(e) => setPhoneConfirmed(e.target.checked)} disabled={isSubmitting} />
        {T.phoneConfirmed}
      </label>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting} className="h-11 border border-slate-200 text-slate-900">
          {T.cancel}
        </Button>
        <Button type="submit" disabled={!canSubmit} className="h-11 disabled:opacity-60">
          {isSubmitting ? CUSTOMER_REQUEST_TEXT.approving : CUSTOMER_REQUEST_TEXT.approve}
        </Button>
      </div>
    </form>
  )
}
