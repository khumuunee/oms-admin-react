import { useState } from 'react'
import type { ShipmentView } from '@/types/shipment'

export interface ShipmentDraftValues {
  market: string
  selectedIds: string[]
}

const EMPTY_SHIPMENT_DRAFT: ShipmentDraftValues = { market: '', selectedIds: [] }

/** Ачилт үүсгэх / засах формын төлөв. `market` хоосон бол хуудас эхний захыг сонгоно. */
export function useShipmentDraft(initial: ShipmentDraftValues = EMPTY_SHIPMENT_DRAFT) {
  const [market, setMarketState] = useState(initial.market)
  const [search, setSearch] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>(initial.selectedIds)
  const [view, setView] = useState<ShipmentView>('orders')

  /** Зах солигдоход өмнөх захын сонголт, хайлт хүчингүй болно. */
  const setMarket = (next: string) => {
    setMarketState(next)
    setSelectedIds([])
    setSearch('')
  }

  const toggleOrder = (id: string) =>
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return { market, setMarket, search, setSearch, selectedIds, toggleOrder, view, setView }
}

export type ShipmentDraft = ReturnType<typeof useShipmentDraft>
