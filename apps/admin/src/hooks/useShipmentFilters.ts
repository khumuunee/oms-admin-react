import { useMemo, useState } from 'react'
import { filterShipments, INITIAL_SHIPMENT_FILTERS } from '@/lib/shipments'
import type { Shipment, ShipmentFilterState } from '@/types/shipment'

export function useShipmentFilters(shipments: Shipment[]) {
  const [filters, setFilters] = useState<ShipmentFilterState>(INITIAL_SHIPMENT_FILTERS)

  const updateFilter = <K extends keyof ShipmentFilterState>(key: K, value: ShipmentFilterState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const filtered = useMemo(() => filterShipments(shipments, filters), [shipments, filters])

  return { filters, updateFilter, filtered }
}
