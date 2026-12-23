import { FilterChips } from '@/components/molecules/FilterChips'
import { SearchBar } from '@/components/molecules/SearchBar'
import { SelectField } from '@/components/molecules/SelectField'
import { CUSTOMER_FILTER_TEXT as T } from '@/lib/customerMessages'
import type { Option } from '@/types/common'
import type {
  CustomerRequestFilterState,
  CustomerRequestStatusFilter,
  CustomerRequestTypeFilter,
} from '@/types/customerRequest'

export interface CustomerRequestFiltersProps {
  filters: CustomerRequestFilterState
  onChange: <K extends keyof CustomerRequestFilterState>(key: K, value: CustomerRequestFilterState[K]) => void
  typeOptions: Option<CustomerRequestTypeFilter>[]
  statusOptions: Option<CustomerRequestStatusFilter>[]
  className?: string
}

/** mobile: босоо дараалал · md+: төрөл, хайлт нэг мөрөнд */
export function CustomerRequestFilters({
  filters,
  onChange,
  typeOptions,
  statusOptions,
  className = '',
}: CustomerRequestFiltersProps) {
  return (
    <section aria-label={T.sectionLabel} className={`flex flex-col gap-3 ${className}`}>
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="md:w-56">
          <SelectField value={filters.type} options={typeOptions} onChange={(v) => onChange('type', v)} label={T.typeLabel} />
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
