import { Store } from 'lucide-react'
import { SelectField } from '@/components/molecules/SelectField'
import { SHIPMENT_FILTER_TEXT } from '@/lib/shipmentMessages'
import type { Option } from '@/types/common'
import type { ShipmentFilterState, ShipmentMarketFilter } from '@/types/shipment'

export interface ShipmentFiltersProps {
  filters: ShipmentFilterState
  onChange: <K extends keyof ShipmentFilterState>(key: K, value: ShipmentFilterState[K]) => void
  marketOptions: Option<ShipmentMarketFilter>[]
  className?: string
}

export function ShipmentFilters({ filters, onChange, marketOptions, className = '' }: ShipmentFiltersProps) {
  return (
    <section aria-label={SHIPMENT_FILTER_TEXT.sectionLabel} className={`flex flex-col ${className}`}>
      <SelectField
        value={filters.market}
        options={marketOptions}
        onChange={(v) => onChange('market', v)}
        label={SHIPMENT_FILTER_TEXT.marketLabel}
        icon={Store}
      />
    </section>
  )
}
