import { Phone, SquarePen } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Customer } from '@oms/shared/types/customer'
import { Badge } from '@oms/ui/atoms/Badge'
import { useHighlightScroll } from '@oms/ui/hooks/useHighlightScroll'
import { buttonClasses } from '@oms/ui/lib/styles'
import { CUSTOMER_CARD_TEXT as T } from '@/lib/customerMessages'
import { getCustomerLabel, isCustomerComplete } from '@/lib/customers'

export interface CustomerCardProps {
  customer: Customer
  editTo: string
  /** Дэлгэцийн голд scroll хийж очоод хүрээг нь түр тодруулна. */
  isHighlighted?: boolean
  onHighlightEnd?: () => void
  className?: string
}

/** Харилцагчийн карт. Зөвхөн утсаар бүртгэгдсэн бол утас нь гарчиг болно. */
export function CustomerCard({
  customer,
  editTo,
  isHighlighted = false,
  onHighlightEnd,
  className = '',
}: CustomerCardProps) {
  const ref = useHighlightScroll<HTMLElement>(isHighlighted)
  const { contactName, phone, extraPhone } = customer
  const isComplete = isCustomerComplete(customer)

  return (
    <article
      ref={ref}
      onAnimationEnd={onHighlightEnd}
      className={`flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isHighlighted ? 'animate-card-highlight' : ''
      } ${className}`}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="min-w-0 text-[15px] leading-snug font-semibold text-slate-900 tabular-nums">
            {isComplete ? getCustomerLabel(customer) : phone}
          </h2>
          {!isComplete && <Badge variant="warning">{T.incomplete}</Badge>}
        </div>
        <p className="text-xs text-slate-500 tabular-nums">
          {isComplete ? [contactName, phone, extraPhone].filter(Boolean).join(' • ') : T.incompleteHint}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${phone.replace(/[^\d+]/g, '')}`}
          aria-label={`${T.call}: ${phone}`}
          className={buttonClasses('secondary')}
        >
          <Phone size={16} aria-hidden="true" />
          {T.call}
        </a>
        <Link to={editTo} className={buttonClasses('tonal')}>
          <SquarePen size={16} aria-hidden="true" />
          {T.edit}
        </Link>
      </div>
    </article>
  )
}
