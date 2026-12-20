import { useId } from 'react'
import { Input } from '@/components/atoms/Input'
import { ChoiceButtons } from '@/components/molecules/ChoiceButtons'
import { FormField } from '@/components/molecules/FormField'
import { ORDER_DETAILS_TEXT } from '@/lib/orderMessages'
import { ORDER_STATUS_CHOICES } from '@/lib/orders'
import { cardClasses } from '@/lib/styles'
import type { OrderStatus } from '@/types/order'

export interface OrderDetailsSectionProps {
  status: OrderStatus
  onStatusChange: (status: OrderStatus) => void
  note: string
  onNoteChange: (note: string) => void
  /** Төлөвийг солих боломжгүй (ж: ачилтын дотроос засах үед). */
  statusLocked?: boolean
  className?: string
}

/** Захиалгын төлөв ба хүргэлтийн тэмдэглэл. */
export function OrderDetailsSection({
  status,
  onStatusChange,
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
