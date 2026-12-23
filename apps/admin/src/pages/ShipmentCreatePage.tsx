import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Order } from '@oms/shared/types/order'
import { useToast } from '@oms/ui/hooks/useToast'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { OrderEditSheet } from '@/components/organisms/OrderEditSheet'
import { OrderSlipDialog } from '@/components/organisms/OrderSlipDialog'
import { ShipmentForm, type ShipmentOrdersState } from '@/components/organisms/ShipmentForm'
import { FormPageLayout } from '@/components/templates/FormPageLayout'
import { useSelectableCustomers } from '@/hooks/useCustomers'
import { useProducts } from '@/hooks/useProducts'
import { useShipmentDraft } from '@/hooks/useShipmentDraft'
import { useCreateShipment, useRefreshShipments, useShipmentMarkets, useShippableOrders } from '@/hooks/useShipments'
import { EDIT_ORDER_TEXT } from '@/lib/orderMessages'
import { SHIPMENT_CREATE_TEXT as T } from '@/lib/shipmentMessages'
import { shipmentListPath } from '@/lib/shipments'
import type { ShipmentsLocationState } from '@/types/shipment'

const FORM_ID = 'create-shipment-form'

export default function ShipmentCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const draft = useShipmentDraft()
  const marketsQuery = useShipmentMarkets()
  const markets = marketsQuery.data ?? []
  const market = draft.market || (markets[0] ?? '')
  const ordersQuery = useShippableOrders(market)
  const customersQuery = useSelectableCustomers()
  const productsQuery = useProducts()
  const createShipment = useCreateShipment()
  const refreshShipments = useRefreshShipments()
  // Падааныг нь хэвлэх гэж буй захиалга
  const [slipOrder, setSlipOrder] = useState<Order | null>(null)
  const [editOrder, setEditOrder] = useState<Order | null>(null)
  // Засаад эсвэл зүгээр хаасан захиалга руу scroll хийж түр тодруулна.
  const [highlightOrderId, setHighlightOrderId] = useState<string>()

  const orders = ordersQuery.data ?? []
  // Засварын дараа ачих боломжгүй болсон (ж: төлөв нь "Шинэ" болсон) захиалга сонголтоос автоматаар хасагдана.
  const selectedOrders = orders.filter((o) => draft.selectedIds.includes(o.id))

  const ordersState: ShipmentOrdersState =
    ordersQuery.isPending || productsQuery.isPending ? 'loading' : ordersQuery.isError ? 'error' : 'ready'

  const submit = () => {
    if (selectedOrders.length === 0) return
    createShipment.mutate(
      { market, orderIds: selectedOrders.map((o) => o.id) },
      {
        onSuccess: (saved) => {
          toast.success(T.success)
          navigate(shipmentListPath, { state: { highlightId: saved.id } satisfies ShipmentsLocationState })
        },
      },
    )
  }

  const closeOrder = (order: Order | null) => {
    setEditOrder(null)
    setHighlightOrderId(order?.id)
  }

  const handleOrderSaved = (order: Order) => {
    toast.success(EDIT_ORDER_TEXT.success)
    closeOrder(order)
    refreshShipments()
  }

  return (
    <FormPageLayout
      title={T.title}
      backTo={shipmentListPath}
      backLabel={T.backLabel}
      formId={marketsQuery.isSuccess ? FORM_ID : undefined}
      submitLabel={createShipment.isPending ? T.submittingLabel : T.submitLabel}
      isSubmitting={createShipment.isPending}
      submitDisabled={selectedOrders.length === 0}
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
          orders={orders}
          selectedOrders={selectedOrders}
          products={productsQuery.data ?? []}
          ordersState={ordersState}
          onEditOrder={setEditOrder}
          onPrintOrder={setSlipOrder}
          highlightOrderId={highlightOrderId}
          onHighlightEnd={() => setHighlightOrderId(undefined)}
          onSubmit={submit}
        />
      )}

      <OrderSlipDialog order={slipOrder} onClose={() => setSlipOrder(null)} />

      <OrderEditSheet
        order={customersQuery.data && productsQuery.data ? editOrder : null}
        customers={customersQuery.data ?? []}
        products={productsQuery.data ?? []}
        onClose={() => closeOrder(editOrder)}
        onSaved={handleOrderSaved}
      />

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
