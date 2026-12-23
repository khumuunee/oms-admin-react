import { Store } from 'lucide-react'
import type { Option } from '@oms/shared/types/common'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { SelectField } from '@oms/ui/molecules/SelectField'
import { CUSTOMER_FILTER_TEXT as T } from '@/lib/customerMessages'
import type { CustomerFilterState } from '@/types/customer'

export interface CustomerFiltersProps {
  filters: CustomerFilterState
  onChange: <K extends keyof CustomerFilterState>(key: K, value: CustomerFilterState[K]) => void
  marketOptions: Option<string>[]
  className?: string
}

/** mobile: босоо дараалал · md+: нэг мөрөнд */
export function CustomerFilters({ filters, onChange, marketOptions, className = '' }: CustomerFiltersProps) {
  return (
    <section aria-label={T.sectionLabel} className={`flex flex-col gap-3 md:flex-row ${className}`}>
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
    </section>
  )
}
