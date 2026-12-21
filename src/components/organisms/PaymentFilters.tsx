import { Store } from 'lucide-react'
import { FilterChips } from '@/components/molecules/FilterChips'
import { SearchBar } from '@/components/molecules/SearchBar'
import { SelectField } from '@/components/molecules/SelectField'
import { PAYMENT_FILTER_TEXT as T } from '@/lib/paymentMessages'
import type { Option } from '@/types/common'
import type { PaymentFilterState, PaymentStatusFilter } from '@/types/payment'

export interface PaymentFiltersProps {
  filters: PaymentFilterState
  onChange: <K extends keyof PaymentFilterState>(key: K, value: PaymentFilterState[K]) => void
  marketOptions: Option<string>[]
  statusOptions: Option<PaymentStatusFilter>[]
  className?: string
}

/** mobile: босоо дараалал · md+: зах, хайлт нэг мөрөнд */
export function PaymentFilters({ filters, onChange, marketOptions, statusOptions, className = '' }: PaymentFiltersProps) {
  return (
    <section aria-label={T.sectionLabel} className={`flex flex-col gap-3 ${className}`}>
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="md:w-56">
          <SelectField
            value={filters.market}
            options={marketOptions}
            onChange={(v) => onChange('market', v)}
            label={T.marketLabel}
            icon={Store}
          />
        </div>
        <div className="md:flex-1">
          <SearchBar value={filters.search} onChange={(v) => onChange('search', v)} placeholder={T.searchPlaceholder} />
        </div>
      </div>
      <FilterChips
        value={filters.status}
        options={statusOptions}
        onChange={(v) => onChange('status', v)}
        label={T.statusLabel}
      />
    </section>
  )
}
