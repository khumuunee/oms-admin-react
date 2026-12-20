import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { ShipmentForm, type ShipmentOrdersState } from '@/components/organisms/ShipmentForm'
import { ShipmentOrderDialog } from '@/components/organisms/ShipmentOrderDialog'
import { FormPageLayout } from '@/components/templates/FormPageLayout'
import { useShipmentDraft } from '@/hooks/useShipmentDraft'
import { useCreateShipment, useShipmentMarkets, useShippableOrders } from '@/hooks/useShipments'
import { useToast } from '@/hooks/useToast'
import { SHIPMENT_CREATE_TEXT as T } from '@/lib/shipmentMessages'
import { shipmentListPath } from '@/lib/shipments'
import type { ShipmentOrder } from '@/types/shipment'

const FORM_ID = 'create-shipment-form'

export default function ShipmentCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const draft = useShipmentDraft()
  const marketsQuery = useShipmentMarkets()
  const markets = marketsQuery.data ?? []
  const market = draft.market || (markets[0] ?? '')
  const ordersQuery = useShippableOrders(market)
  const createShipment = useCreateShipment()
  const [detailOrder, setDetailOrder] = useState<ShipmentOrder | null>(null)

  const ordersState: ShipmentOrdersState = ordersQuery.isPending ? 'loading' : ordersQuery.isError ? 'error' : 'ready'

  const submit = () => {
    if (draft.selectedIds.length === 0) return
    createShipment.mutate(
      { market, orderIds: draft.selectedIds },
      {
        onSuccess: () => {
          toast.success(T.success)
          navigate(shipmentListPath)
        },
      },
    )
  }

  return (
    <FormPageLayout
      title={T.title}
      backTo={shipmentListPath}
      backLabel={T.backLabel}
      formId={marketsQuery.isSuccess ? FORM_ID : undefined}
      submitLabel={createShipment.isPending ? T.submittingLabel : T.submitLabel}
      isSubmitting={createShipment.isPending}
      submitDisabled={draft.selectedIds.length === 0}
    >
      {marketsQuery.isPending ? (
        <StatusMessage>{T.loading}</StatusMessage>
      ) : marketsQuery.isError ? (
        <StatusMessage tone="error">{T.loadError}</StatusMessage>
      ) : (
        <ShipmentForm
          id={FORM_ID}
          draft={draft}
          market={market}
          marketOptions={markets.map((m) => ({ value: m, label: m }))}
          orders={ordersQuery.data ?? []}
          ordersState={ordersState}
          onShowDetails={setDetailOrder}
          onSubmit={submit}
        />
      )}

      <ShipmentOrderDialog order={detailOrder} onClose={() => setDetailOrder(null)} />

      <AlertDialog
        open={createShipment.isError}
        title={T.errorTitle}
        description={T.error}
        dismissLabel={T.errorDismiss}
        onClose={createShipment.reset}
      />
    </FormPageLayout>
  )
}
