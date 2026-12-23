import type { FormEvent } from 'react'
import type { Option } from '@oms/shared/types/common'
import type { Order } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { Badge } from '@oms/ui/atoms/Badge'
import { FormField } from '@oms/ui/molecules/FormField'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { SegmentedControl } from '@oms/ui/molecules/SegmentedControl'
import { SelectField } from '@oms/ui/molecules/SelectField'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { ShipmentOrderPicker } from '@/components/organisms/ShipmentOrderPicker'
import { ShipmentProductBreakdown } from '@/components/organisms/ShipmentProductBreakdown'
import { ShipmentSummaryCard } from '@/components/organisms/ShipmentSummaryCard'
import type { ShipmentDraft } from '@/hooks/useShipmentDraft'
import { SHIPMENT_FORM_TEXT as T } from '@/lib/shipmentMessages'
import {
  aggregateShipmentProducts,
  calcShipmentTotals,
  filterShipmentOrders,
  SHIPMENT_VIEW_OPTIONS,
} from '@/lib/shipments'

export type ShipmentOrdersState = 'loading' | 'error' | 'ready'

export interface ShipmentFormProps {
  id: string
  draft: ShipmentDraft
  /** Сонгогдсон зах (`draft.market` хоосон бол эхний зах) */
  market: string
  marketOptions: Option<string>[]
  /** Сонгосон захын бүх ачих захиалга */
  orders: Order[]
  /** Ачилтад сонгогдсон (одоо ч ачих боломжтой) захиалгууд */
  selectedOrders: Order[]
  /** "Бараагаар" харагдацад ангиллыг авах каталог */
  products: Product[]
  ordersState: ShipmentOrdersState
  onEditOrder: (order: Order) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrintOrder: (order: Order) => void
  /** Scroll хийж очоод тодруулах захиалгын id (засагдсаны дараа) */
  highlightOrderId?: string
  onHighlightEnd?: () => void
  onSubmit: () => void
  /** Захыг солих боломжгүй (засах үед). */
  marketLocked?: boolean
  /** Зөвхөн харах: зах, захиалгын сонголт түгжигдэнэ (хүргэгдсэн ачилт). */
  readOnly?: boolean
  className?: string
}

/** Ачилт үүсгэх / засах форм. Төлөвийг `useShipmentDraft` эзэмшинэ. */
export function ShipmentForm({
  id,
  draft,
  market,
  marketOptions,
  orders,
  selectedOrders,
  products,
  ordersState,
  onEditOrder,
  onPrintOrder,
  highlightOrderId,
  onHighlightEnd,
  onSubmit,
  marketLocked = false,
  readOnly = false,
  className = '',
}: ShipmentFormProps) {
  const visibleOrders = filterShipmentOrders(orders, draft.search)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit()
  }

  const renderSelection = () => {
    if (ordersState === 'loading') return <StatusMessage>{T.ordersLoading}</StatusMessage>
    if (ordersState === 'error') return <StatusMessage tone="error">{T.ordersLoadError}</StatusMessage>
    if (draft.view === 'products') return <ShipmentProductBreakdown products={aggregateShipmentProducts(selectedOrders, products)} />
    return (
      <ShipmentOrderPicker
        orders={visibleOrders}
        isSearching={draft.search.trim() !== ''}
        selectedIds={draft.selectedIds}
        onToggle={draft.toggleOrder}
        onEdit={onEditOrder}
        onPrint={onPrintOrder}
        highlightId={highlightOrderId}
        onHighlightEnd={onHighlightEnd}
        readOnly={readOnly}
      />
    )
  }

  return (
    <form id={id} onSubmit={handleSubmit} className={`flex flex-col gap-4 ${className}`}>
      <FormField label={T.marketLabel} htmlFor="shipment-market" required>
        <SelectField id="shipment-market" value={market} options={marketOptions} onChange={draft.setMarket} label={T.marketLabel} disabled={marketLocked || readOnly} />
      </FormField>

      <FormField label={T.stallSearchLabel} htmlFor="shipment-stall-search">
        <SearchBar
          id="shipment-stall-search"
          value={draft.search}
          onChange={draft.setSearch}
          placeholder={T.stallSearchPlaceholder}
          standalone={false}
        />
      </FormField>

      <section aria-label={T.ordersSectionLabel} className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-slate-900">
            {T.ordersTitle}
            <span aria-hidden="true" className="ml-1 text-red-600">
              *
            </span>
          </span>
          <Badge variant="primary">
            {selectedOrders.length} {T.selectedSuffix}
          </Badge>
        </div>
        <SegmentedControl value={draft.view} options={SHIPMENT_VIEW_OPTIONS} onChange={draft.setView} label={T.viewLabel} />
        {renderSelection()}
      </section>

      <ShipmentSummaryCard totals={calcShipmentTotals(selectedOrders)} />
    </form>
  )
}
