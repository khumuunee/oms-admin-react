import type { Option } from '@oms/shared/types/common'
import type { OrderFilterState, OrderStatusFilter } from '@oms/shared/types/order'
import { FilterChips } from '@oms/ui/molecules/FilterChips'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { ORDER_FILTER_TEXT } from '@/lib/orderMessages'

export interface OrderFiltersProps {
  filters: OrderFilterState
  onChange: <K extends keyof OrderFilterState>(key: K, value: OrderFilterState[K]) => void
  statusOptions: Option<OrderStatusFilter>[]
  className?: string
}

export function OrderFilters({ filters, onChange, statusOptions, className = '' }: OrderFiltersProps) {
  return (
    <section aria-label={ORDER_FILTER_TEXT.sectionLabel} className={`flex flex-col gap-3 ${className}`}>
      <SearchBar
        value={filters.search}
        onChange={(v) => onChange('search', v)}
        placeholder={ORDER_FILTER_TEXT.searchPlaceholder}
      />
      <FilterChips
        value={filters.status}
        options={statusOptions}
        onChange={(v) => onChange('status', v)}
        label={ORDER_FILTER_TEXT.statusLabel}
      />
    </section>
  )
}
