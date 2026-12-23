import { Link } from 'react-router-dom'
import { formatDateTime } from '@oms/shared/lib/format'
import type { Payment } from '@oms/shared/types/payment'
import { Price } from '@oms/ui/atoms/Price'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { buttonClasses } from '@oms/ui/lib/styles'
import { PaymentStatusBadge } from '@/components/molecules/PaymentStatusBadge'
import { getCustomerLabel } from '@/lib/customers'
import { PAYMENT_CARD_TEXT as T } from '@/lib/paymentMessages'

export interface PaymentCardProps {
  payment: Payment
  detailTo: string
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
  className?: string
}

/** Төлбөрийн хүсэлтийн карт: харилцагч, төлөв, захиалгын тоо, нийт дүн. */
export function PaymentCard({
  payment,
  detailTo,
  isHighlighted = false,
  onHighlightEnd,
  className = '',
}: PaymentCardProps) {
  const ref = useHighlightScroll<HTMLElement>(isHighlighted)
  const { code, createdAt, status, customer, orders, totalAmount } = payment

  return (
    <article
      ref={ref}
      onAnimationEnd={onHighlightEnd}
      className={`flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isHighlighted ? 'animate-card-highlight' : ''
      } ${className}`}
    >
      <header className="flex items-center justify-between gap-2 text-xs tabular-nums">
        <span className="font-mono font-medium text-slate-500">#{code}</span>
        <time dateTime={createdAt} className="shrink-0 text-slate-500">
          {formatDateTime(createdAt)}
        </time>
      </header>

      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="min-w-0 text-[15px] leading-snug font-semibold text-slate-900">{getCustomerLabel(customer)}</h2>
          <PaymentStatusBadge status={status} />
        </div>
        <p className="text-xs text-slate-500 tabular-nums">
          {customer.contactName} • {customer.phone}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2">
        <span className="text-xs text-slate-500 tabular-nums">
          {T.totalPrefix} {orders.length} {T.ordersUnit}
        </span>
        <Price amount={totalAmount} />
      </div>

      <Link to={detailTo} className={`${buttonClasses('tonal')} mt-1 w-full font-medium`}>
        {T.details}
      </Link>
    </article>
  )
}
