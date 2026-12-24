import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDateTime } from '@oms/shared/lib/format'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { buttonClasses } from '@oms/ui/lib/styles'
import { LabeledTotal } from '@oms/ui/molecules/LabeledTotal'
import { PaymentStatusBadge } from '@oms/ui/molecules/PaymentStatusBadge'
import { PAYMENT_CARD_TEXT as T } from '@/lib/paymentMessages'
import type { MyPayment } from '@/types/payment'

export interface PaymentCardProps {
  payment: MyPayment
  detailTo: string
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
}

/** Илгээсэн төлбөрийн хүсэлтийн карт. */
export function PaymentCard({ payment, detailTo, isHighlighted = false, onHighlightEnd }: PaymentCardProps) {
  const ref = useHighlightScroll<HTMLElement>(isHighlighted)
  const { code, createdAt, status, orders, totalAmount, returnReason } = payment

  return (
    <article
      ref={ref}
      onAnimationEnd={onHighlightEnd}
      className={`flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isHighlighted ? 'animate-card-highlight' : ''
      }`}
    >
      <header className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1 text-xs text-slate-500 tabular-nums">
          <h2 className="font-mono text-sm font-medium text-slate-900">#{code}</h2>
          <span>
            <time dateTime={createdAt}>{formatDateTime(createdAt)}</time> • {orders.length} {T.ordersUnit}
          </span>
        </div>
        <PaymentStatusBadge status={status} />
      </header>

      {returnReason && (
        <p className="rounded-lg bg-red-50 p-2 text-xs break-words text-red-800">
          <span className="font-medium">{T.returnReason}:</span> {returnReason}
        </p>
      )}

      <footer className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <LabeledTotal label={T.total} amount={totalAmount} />
        <Link to={detailTo} aria-label={`#${code} ${T.details}`} className={buttonClasses('tonal')}>
          {T.details}
          <ChevronRight size={16} aria-hidden="true" />
        </Link>
      </footer>
    </article>
  )
}
