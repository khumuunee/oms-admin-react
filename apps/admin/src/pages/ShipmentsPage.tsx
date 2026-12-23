import { useMemo } from 'react'
import { Truck } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { EmptyState } from '@/components/molecules/EmptyState'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { PageHeader } from '@/components/organisms/PageHeader'
import { ShipmentFilters } from '@/components/organisms/ShipmentFilters'
import { ShipmentList } from '@/components/organisms/ShipmentList'
import { MainLayout } from '@/components/templates/MainLayout'
import { useShipmentFilters } from '@/hooks/useShipmentFilters'
import { useShipments } from '@/hooks/useShipments'
import { EMPTY_SHIPMENTS, SHIPMENT_PAGE_TEXT } from '@/lib/shipmentMessages'
import {
  SHIPMENT_STATUS_OPTIONS,
  shipmentCreatePath,
  shipmentDeliveryPath,
  shipmentDetailPath,
  toMarketOptions,
} from '@/lib/shipments'
import { iconButtonClasses } from '@/lib/styles'
import type { ShipmentsLocationState } from '@/types/shipment'

export default function ShipmentsPage() {
  const { data: shipments = [], isPending, isError } = useShipments()
  const { filters, updateFilter, filtered } = useShipmentFilters(shipments)
  const marketOptions = useMemo(() => toMarketOptions(shipments), [shipments])
  const navigate = useNavigate()
  const { state } = useLocation()
  const highlightId = (state as ShipmentsLocationState | null)?.highlightId

  return (
    <MainLayout
      header={
        <PageHeader
          title={SHIPMENT_PAGE_TEXT.title}
          badge={`${filtered.length} ${SHIPMENT_PAGE_TEXT.countSuffix}`}
          action={
            <Link
              to={shipmentCreatePath}
              aria-label={SHIPMENT_PAGE_TEXT.createLabel}
              title={SHIPMENT_PAGE_TEXT.createLabel}
              className={iconButtonClasses('primary', 'lg')}
            >
              {/* Lucide-д "truck-plus" байхгүй тул баруун дээд буланд нь нэмэх тэмдэг зурав (viewBox-ийг дээш 2 нэгж шилжүүлж зай гаргасан). */}
              <Truck size={22} viewBox="0 -2 24 24" aria-hidden="true">
                <path d="M19.5 -0.5v5M17 2h5" />
              </Truck>
            </Link>
          }
        />
      }
    >
      <ShipmentFilters filters={filters} onChange={updateFilter} marketOptions={marketOptions} statusOptions={SHIPMENT_STATUS_OPTIONS} />

      {isPending ? (
        <StatusMessage>{SHIPMENT_PAGE_TEXT.loading}</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">{SHIPMENT_PAGE_TEXT.loadError}</StatusMessage>
      ) : (
        <ShipmentList
          shipments={filtered}
          getDeliveryPath={(s) => shipmentDeliveryPath(s.id)}
          getDetailPath={(s) => shipmentDetailPath(s.id)}
          highlightId={highlightId}
          // state-ийг цэвэрлэнэ: refresh / буцах үед дахин тодрохгүй
          onHighlightEnd={() => navigate('.', { replace: true, state: null, preventScrollReset: true })}
          emptyState={
            shipments.length === 0 ? (
              <EmptyState icon={Truck} title={EMPTY_SHIPMENTS.title} description={EMPTY_SHIPMENTS.description} />
            ) : undefined
          }
        />
      )}
    </MainLayout>
  )
}
