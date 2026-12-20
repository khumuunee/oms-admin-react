import { useState } from 'react'
import type { ShipmentView } from '@/types/shipment'

/** Ачилт үүсгэх формын төлөв. `market` хоосон бол хуудас эхний захыг сонгоно. */
export function useShipmentDraft() {
  const [market, setMarketState] = useState('')
  const [search, setSearch] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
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
