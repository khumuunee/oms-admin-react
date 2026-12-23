import type { Option } from '@oms/shared/types/common'
import type { CategoryFilter } from '@oms/shared/types/product'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { SegmentedControl } from '@oms/ui/molecules/SegmentedControl'
import { SelectField } from '@oms/ui/molecules/SelectField'
import type { ProductFilterState, StockFilter } from '@/types/product'

export interface ProductFiltersProps {
  filters: ProductFilterState
  onChange: <K extends keyof ProductFilterState>(key: K, value: ProductFilterState[K]) => void
  categoryOptions: Option<CategoryFilter>[]
  stockOptions: Option<StockFilter>[]
  className?: string
}

/** mobile: босоо дараалал · md+: нэг мөрөнд */
export function ProductFilters({ filters, onChange, categoryOptions, stockOptions, className = '' }: ProductFiltersProps) {
  return (
    <div className={`flex flex-col gap-3 md:flex-row md:items-center ${className}`}>
      <section aria-label="Хайлт ба ангилал" className="flex flex-col gap-3 md:flex-1 md:flex-row">
        <div className="md:flex-1">
          <SearchBar
            value={filters.search}
            onChange={(v) => onChange('search', v)}
            placeholder="Барааны нэрээр хайх..."
          />
        </div>
        <div className="md:w-56">
          <SelectField
            value={filters.category}
            options={categoryOptions}
            onChange={(v) => onChange('category', v)}
            label="Ангилал шүүлтүүр"
          />
        </div>
      </section>
      <section aria-label="Төлөв шүүлтүүр" className="md:w-72">
        <SegmentedControl
          value={filters.stock}
          options={stockOptions}
          onChange={(v) => onChange('stock', v)}
          label="Төлөв"
        />
      </section>
    </div>
  )
}
