import { X } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { IconButton } from '@/components/atoms/IconButton'
import { LabeledTotal } from '@/components/molecules/LabeledTotal'
import { Modal } from '@/components/organisms/Modal'
import { getCustomerLabel } from '@/lib/customers'
import { HANDOVER_PAYMENT_TEXT as T } from '@/lib/orderMessages'
import type { Customer } from '@/types/customer'
import type { HandoverPayment } from '@/types/order'

export interface HandoverPaymentSummary {
  /** Шинэ захиалгын дугаар хараахан ирээгүй байж болно */
  code?: string
  customer: Customer
  totalAmount: number
}

export interface HandoverPaymentDialogProps {
  /** Өгөөгүй бол хаалттай */
  summary?: HandoverPaymentSummary
  onAnswer: (payment: HandoverPayment) => void
  /** Хариулалгүй хаах: хүлээлцэхгүй */
  onClose: () => void
}

const TITLE_ID = 'handover-payment-dialog-title'

/** «Шууд төлөх» захиалгыг хүлээлцэхийн өмнө төлбөр авсан эсэхийг асуух pop-up. */
export function HandoverPaymentDialog({ summary, onAnswer, onClose }: HandoverPaymentDialogProps) {
  return (
    <Modal open={summary !== undefined} onClose={onClose} labelledBy={TITLE_ID}>
      {summary && (
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col gap-1">
              <h2 id={TITLE_ID} className="text-lg leading-snug font-bold text-slate-900">
                {T.title}
              </h2>
              <p className="text-xs text-slate-500">{T.description}</p>
            </div>
            <IconButton icon={X} label={T.closeLabel} variant="muted" onClick={onClose} />
          </div>

          <div className="flex items-end justify-between gap-2 rounded-lg bg-slate-100 p-3">
            <div className="flex min-w-0 flex-col gap-1">
              {summary.code && (
                <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">#{summary.code}</span>
              )}
              <span className="text-sm font-semibold text-slate-900">{getCustomerLabel(summary.customer)}</span>
            </div>
            <LabeledTotal label={T.totalLabel} amount={summary.totalAmount} className="shrink-0 items-end" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              onClick={() => onAnswer('credit')}
              className="h-11 border border-slate-200 text-slate-900"
            >
              {T.credit}
            </Button>
            <Button onClick={() => onAnswer('paid')} className="h-11">
              {T.paid}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
