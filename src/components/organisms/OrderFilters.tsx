import { FilterChips } from '@/components/molecules/FilterChips'
import { SearchBar } from '@/components/molecules/SearchBar'
import { ORDER_FILTER_TEXT } from '@/lib/orderMessages'
import type { Option } from '@/types/common'
import type { OrderFilterState, OrderStatusFilter } from '@/types/order'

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
