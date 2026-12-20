import { useId } from 'react'
import { ContactInfo } from '@/components/molecules/ContactInfo'
import { FormField } from '@/components/molecules/FormField'
import { SelectField } from '@/components/molecules/SelectField'
import { ORDER_CUSTOMER_TEXT } from '@/lib/orderMessages'
import { cardClasses } from '@/lib/styles'
import type { Customer } from '@/types/customer'

export interface OrderCustomerSectionProps {
  customers: Customer[]
  selected: Customer
  onSelect: (customerId: string) => void
  /** Урьдчилсан захиалгын дугаар, ж: "Z-2051" */
  orderCode?: string
  /** Зах, лангууг солих боломжгүй (ж: ачилтын дотроос засах үед). */
  locked?: boolean
  className?: string
}

/** Зах → лангуу сонгоход харилцагчийн холбоо барих мэдээлэл харагдана. */
export function OrderCustomerSection({
  customers,
  selected,
  onSelect,
  orderCode,
  locked = false,
  className = '',
}: OrderCustomerSectionProps) {
  const fieldId = useId()
  const markets = [...new Set(customers.map((c) => c.market))]
  const stalls = customers.filter((c) => c.market === selected.market)

  const selectMarket = (market: string) => {
    const first = customers.find((c) => c.market === market)
    if (first) onSelect(first.id)
  }

  return (
    <section aria-label={ORDER_CUSTOMER_TEXT.title} className={`${cardClasses} flex flex-col gap-3 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base leading-[22px] font-semibold text-slate-900">{ORDER_CUSTOMER_TEXT.title}</h2>
        {orderCode && <span className="font-mono text-xs font-medium text-slate-500">#{orderCode}</span>}
      </div>

      <FormField label={ORDER_CUSTOMER_TEXT.marketLabel} htmlFor={`${fieldId}-market`} compact>
        <SelectField
          id={`${fieldId}-market`}
          value={selected.market}
          options={markets.map((m) => ({ value: m, label: m }))}
          onChange={selectMarket}
          label={ORDER_CUSTOMER_TEXT.marketLabel}
          tone="muted"
          disabled={locked}
        />
      </FormField>

      <FormField label={ORDER_CUSTOMER_TEXT.stallLabel} htmlFor={`${fieldId}-stall`} compact>
        <SelectField
          id={`${fieldId}-stall`}
          value={selected.id}
          options={stalls.map((c) => ({ value: c.id, label: c.stall }))}
          onChange={onSelect}
          label={ORDER_CUSTOMER_TEXT.stallLabel}
          tone="muted"
          disabled={locked}
        />
      </FormField>

      <ContactInfo name={selected.contactName} phone={selected.phone} />
    </section>
  )
}
