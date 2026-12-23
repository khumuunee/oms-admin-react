import { useId } from 'react'
import { ORDER_STATUS_CHOICES } from '@oms/shared/lib/orders'
import type { OrderPaymentStatus, OrderStatus } from '@oms/shared/types/order'
import { Input } from '@oms/ui/atoms/Input'
import { cardClasses } from '@oms/ui/lib/styles'
import { ChoiceButtons } from '@oms/ui/molecules/ChoiceButtons'
import { FormField } from '@oms/ui/molecules/FormField'
import { OrderPaymentBadge } from '@oms/ui/molecules/OrderPaymentBadge'
import { ORDER_DETAILS_TEXT } from '@/lib/orderMessages'
import { ORDER_PAYMENT_CHOICES } from '@/lib/orders'

export interface OrderDetailsSectionProps {
  status: OrderStatus
  onStatusChange: (status: OrderStatus) => void
  paymentStatus: OrderPaymentStatus
  onPaymentStatusChange: (paymentStatus: OrderPaymentStatus) => void
  note: string
  onNoteChange: (note: string) => void
  /** Төлөвийг солих боломжгүй (ж: ачилтын дотроос засах үед). */
  statusLocked?: boolean
  className?: string
}

/** Захиалгын төлөв, төлбөрийн нөхцөл ба хүргэлтийн тэмдэглэл. */
export function OrderDetailsSection({
  status,
  onStatusChange,
  paymentStatus,
  onPaymentStatusChange,
  note,
  onNoteChange,
  statusLocked = false,
  className = '',
}: OrderDetailsSectionProps) {
  const noteId = useId()

  return (
    <section
      aria-label={ORDER_DETAILS_TEXT.sectionLabel}
      className={`${cardClasses} flex flex-col gap-3 ${className}`}
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-base leading-[22px] font-semibold text-slate-900">{ORDER_DETAILS_TEXT.statusLabel}</h2>
        <ChoiceButtons
          value={status}
          options={ORDER_STATUS_CHOICES}
          onChange={onStatusChange}
          label={ORDER_DETAILS_TEXT.statusLabel}
          disabled={statusLocked}
        />
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-base leading-[22px] font-semibold text-slate-900">{ORDER_DETAILS_TEXT.paymentLabel}</h2>
        {paymentStatus === 'credit-closed' ? (
          <OrderPaymentBadge status={paymentStatus} className="self-start" />
        ) : (
          <ChoiceButtons
            value={paymentStatus}
            options={ORDER_PAYMENT_CHOICES}
            onChange={onPaymentStatusChange}
            label={ORDER_DETAILS_TEXT.paymentLabel}
          />
        )}
      </div>

      <FormField label={ORDER_DETAILS_TEXT.noteLabel} htmlFor={noteId} compact>
        <Input
          id={noteId}
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder={ORDER_DETAILS_TEXT.notePlaceholder}
          tone="muted"
        />
      </FormField>
    </section>
  )
}
