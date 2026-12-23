import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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
import { useRefreshShipments, useShipment, useShippableOrders, useUpdateShipment } from '@/hooks/useShipments'
import { EDIT_ORDER_TEXT } from '@/lib/orderMessages'
import { SHIPMENT_EDIT_TEXT as T } from '@/lib/shipmentMessages'
import { shipmentListPath } from '@/lib/shipments'
import type { Shipment, ShipmentsLocationState } from '@/types/shipment'

const FORM_ID = 'edit-shipment-form'

/** Жагсаалт руу буцахад энэ ачилт руу scroll хийж тодруулна. */
const backStateFor = (id: string): ShipmentsLocationState => ({ highlightId: id })

export default function ShipmentEditPage() {
  const { id = '' } = useParams()
  const { data: shipment, isPending } = useShipment(id)

  if (shipment) return <ShipmentEditor key={shipment.id} shipment={shipment} />

  return (
    <FormPageLayout
      title={T.title}
      backTo={shipmentListPath}
      backLabel={T.backLabel}
      backState={backStateFor(id)}
      submitLabel={T.submitLabel}
    >
      {isPending ? <StatusMessage>{T.loading}</StatusMessage> : <StatusMessage tone="error">{T.loadError}</StatusMessage>}
    </FormPageLayout>
  )
}

interface ShipmentEditorProps {
  shipment: Shipment
}

function ShipmentEditor({ shipment }: ShipmentEditorProps) {
  const navigate = useNavigate()
  const toast = useToast()
  const draft = useShipmentDraft({ market: shipment.market, selectedIds: shipment.orderIds })
  const ordersQuery = useShippableOrders(shipment.market, shipment.id)
  const customersQuery = useSelectableCustomers()
  const productsQuery = useProducts()
  const updateShipment = useUpdateShipment()
  const refreshShipments = useRefreshShipments()
  // Падааныг нь хэвлэх гэж буй захиалга
  const [slipOrder, setSlipOrder] = useState<Order | null>(null)
  const [editOrder, setEditOrder] = useState<Order | null>(null)
  // Засаад эсвэл зүгээр хаасан захиалга руу scroll хийж түр тодруулна.
  const [highlightOrderId, setHighlightOrderId] = useState<string>()

  // Хүргэгдсэн ачилтыг зөвхөн харна.
  const readOnly = shipment.status === 'delivered'
  const orders = ordersQuery.data ?? []
  const selectedOrders = orders.filter((o) => draft.selectedIds.includes(o.id))

  const ordersState: ShipmentOrdersState =
    ordersQuery.isPending || productsQuery.isPending ? 'loading' : ordersQuery.isError ? 'error' : 'ready'

  const submit = () => {
    if (readOnly || selectedOrders.length === 0) return
    updateShipment.mutate(
      { id: shipment.id, input: { orderIds: selectedOrders.map((o) => o.id) } },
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
      title={readOnly ? T.viewTitle : T.title}
      backTo={shipmentListPath}
      backLabel={T.backLabel}
      backState={backStateFor(shipment.id)}
      formId={readOnly ? undefined : FORM_ID}
      submitLabel={updateShipment.isPending ? T.submittingLabel : T.submitLabel}
      isSubmitting={updateShipment.isPending}
      submitDisabled={selectedOrders.length === 0}
    >
      <ShipmentForm
        id={FORM_ID}
        draft={draft}
        market={shipment.market}
        marketOptions={[{ value: shipment.market, label: shipment.market }]}
        orders={orders}
        selectedOrders={selectedOrders}
        products={productsQuery.data ?? []}
        ordersState={ordersState}
        onEditOrder={setEditOrder}
        onPrintOrder={setSlipOrder}
        highlightOrderId={highlightOrderId}
        onHighlightEnd={() => setHighlightOrderId(undefined)}
        onSubmit={submit}
        marketLocked
        readOnly={readOnly}
      />

      <OrderSlipDialog order={slipOrder} onClose={() => setSlipOrder(null)} />

      <OrderEditSheet
        order={customersQuery.data && productsQuery.data ? editOrder : null}
        customers={customersQuery.data ?? []}
        products={productsQuery.data ?? []}
        onClose={() => closeOrder(editOrder)}
        onSaved={handleOrderSaved}
      />

      <AlertDialog
        open={updateShipment.isError}
        title={T.errorTitle}
        description={T.error}
        dismissLabel={T.errorDismiss}
        onClose={updateShipment.reset}
      />
    </FormPageLayout>
  )
}
