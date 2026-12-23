import { Store } from 'lucide-react'
import { FilterChips } from '@/components/molecules/FilterChips'
import { SelectField } from '@/components/molecules/SelectField'
import { SHIPMENT_FILTER_TEXT } from '@/lib/shipmentMessages'
import type { Option } from '@/types/common'
import type { ShipmentFilterState, ShipmentMarketFilter, ShipmentStatusFilter } from '@/types/shipment'

export interface ShipmentFiltersProps {
  filters: ShipmentFilterState
  onChange: <K extends keyof ShipmentFilterState>(key: K, value: ShipmentFilterState[K]) => void
  marketOptions: Option<ShipmentMarketFilter>[]
  statusOptions: Option<ShipmentStatusFilter>[]
  className?: string
}

export function ShipmentFilters({ filters, onChange, marketOptions, statusOptions, className = '' }: ShipmentFiltersProps) {
  return (
    <section aria-label={SHIPMENT_FILTER_TEXT.sectionLabel} className={`flex flex-col gap-3 ${className}`}>
      <SelectField
        value={filters.market}
        options={marketOptions}
        onChange={(v) => onChange('market', v)}
        label={SHIPMENT_FILTER_TEXT.marketLabel}
        icon={Store}
      />
      <FilterChips
        value={filters.status}
        options={statusOptions}
        onChange={(v) => onChange('status', v)}
        label={SHIPMENT_FILTER_TEXT.statusLabel}
      />
    </section>
  )
}
