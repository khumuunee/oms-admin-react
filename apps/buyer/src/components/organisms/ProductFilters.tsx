import type { Option } from '@oms/shared/types/common'
import type { CategoryFilter } from '@oms/shared/types/product'
import { FilterChips } from '@oms/ui/molecules/FilterChips'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { PRODUCT_FILTER_TEXT } from '@/lib/productMessages'
import type { ProductFilterState } from '@/types/product'

export interface ProductFiltersProps {
  filters: ProductFilterState
  onChange: <K extends keyof ProductFilterState>(key: K, value: ProductFilterState[K]) => void
  categoryOptions: Option<CategoryFilter>[]
  className?: string
}

export function ProductFilters({ filters, onChange, categoryOptions, className = '' }: ProductFiltersProps) {
  return (
    <section aria-label={PRODUCT_FILTER_TEXT.sectionLabel} className={`flex flex-col gap-3 ${className}`}>
      <SearchBar
        value={filters.search}
        onChange={(v) => onChange('search', v)}
        placeholder={PRODUCT_FILTER_TEXT.searchPlaceholder}
      />
      <FilterChips
        value={filters.category}
        options={categoryOptions}
        onChange={(v) => onChange('category', v)}
        label={PRODUCT_FILTER_TEXT.categoryLabel}
      />
    </section>
  )
}
