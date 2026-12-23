import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Order } from '@oms/shared/types/order'
import { useToast } from '@oms/ui/hooks/useToast'
import { FormField } from '@oms/ui/molecules/FormField'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { HandoverPaymentDialog } from '@/components/organisms/HandoverPaymentDialog'
import { OrderSlipDialog } from '@/components/organisms/OrderSlipDialog'
import { PageHeader } from '@/components/organisms/PageHeader'
import { ShipmentDeliveryOrderList } from '@/components/organisms/ShipmentDeliveryOrderList'
import { ShipmentDeliverySummary } from '@/components/organisms/ShipmentDeliverySummary'
import { ShipmentHandoverDialog } from '@/components/organisms/ShipmentHandoverDialog'
import { MainLayout } from '@/components/templates/MainLayout'
import { useProducts } from '@/hooks/useProducts'
import { useHandOverShipmentOrder, useShipment, useShipmentOrders } from '@/hooks/useShipments'
import { needsHandoverPayment } from '@/lib/orders'
import { SHIPMENT_DELIVERY_TEXT as T, SHIPMENT_HANDOVER_TEXT, SHIPMENT_ORDER_TEXT } from '@/lib/shipmentMessages'
import { countDeliveredOrders, filterShipmentOrders, shipmentListPath } from '@/lib/shipments'
import type { HandoverPayment } from '@/types/order'
import type { ShipmentsLocationState } from '@/types/shipment'

export default function ShipmentDeliveryPage() {
  const { id = '' } = useParams()
  const toast = useToast()
  const shipmentQuery = useShipment(id)
  const ordersQuery = useShipmentOrders(id)
  const productsQuery = useProducts()
  const handOver = useHandOverShipmentOrder()
  const [search, setSearch] = useState('')
  // Захиалгыг id-аар хадгалж, хүлээлцсэний дараа шинэ төлөвийг cache-ээс авна.
  const [openOrderId, setOpenOrderId] = useState<string | null>(null)
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)
  // Хүлээлцсэн эсвэл дэлгэрэнгүйг нь хаасан захиалга руу scroll хийж түр тодруулна.
  const [highlightOrderId, setHighlightOrderId] = useState<string>()

  // Падааныг нь хэвлэх гэж буй захиалга
  const [slipOrder, setSlipOrder] = useState<Order | null>(null)

  const shipment = shipmentQuery.data
  const orders = ordersQuery.data ?? []
  const openOrder = orders.find((o) => o.id === openOrderId) ?? null

  const closeOrder = (orderId?: string) => {
    setOpenOrderId(null)
    setHighlightOrderId(orderId)
  }

  const handleHandOver = (order: Order, payment?: HandoverPayment) => {
    if (!payment && needsHandoverPayment('handed-over', order.paymentStatus)) {
      setIsPaymentOpen(true)
      return
    }
    setIsPaymentOpen(false)
    handOver.mutate(
      { shipmentId: id, orderId: order.id, payment },
      {
        onSuccess: () => {
          closeOrder(order.id)
          const { stall } = order.customer
          toast.success(
            `${SHIPMENT_HANDOVER_TEXT.success}: #${order.code} • ${stall} ${SHIPMENT_ORDER_TEXT.stallSuffix} • ${countOrderBoxes(order.items)} ${SHIPMENT_HANDOVER_TEXT.boxesUnit}`,
          )
        },
      },
    )
  }

  const renderContent = () => {
    if (shipmentQuery.isPending || ordersQuery.isPending) return <StatusMessage>{T.loading}</StatusMessage>
    if (!shipment || ordersQuery.isError) return <StatusMessage tone="error">{T.loadError}</StatusMessage>

    return (
      <>
        <ShipmentDeliverySummary shipment={shipment} deliveredCount={countDeliveredOrders(orders)} />

        <FormField label={T.stallSearchLabel} htmlFor="delivery-stall-search">
          <SearchBar
            id="delivery-stall-search"
            value={search}
            onChange={setSearch}
            placeholder={T.stallSearchPlaceholder}
          />
        </FormField>

        <ShipmentDeliveryOrderList orders={filterShipmentOrders(orders, search)} onOpen={(o) => setOpenOrderId(o.id)}
          onPrint={setSlipOrder}
          highlightId={highlightOrderId}
          onHighlightEnd={() => setHighlightOrderId(undefined)}
        />
      </>
    )
  }

  return (
    <MainLayout header={<PageHeader
          title={T.title}
          backTo={shipmentListPath}
          backLabel={T.backLabel}
          // Жагсаалт руу буцахад энэ ачилт руу scroll хийж тодруулна.
          backState={{ highlightId: id } satisfies ShipmentsLocationState}
        />} bottomNav={null}>
      <div className="flex flex-col gap-4">{renderContent()}</div>

      <ShipmentHandoverDialog
        order={openOrder}
        products={productsQuery.data ?? []}
        isHandingOver={handOver.isPending}
        onHandOver={handleHandOver}
        onClose={() => closeOrder(openOrder?.id)}
      />

      <HandoverPaymentDialog
        summary={
          isPaymentOpen && openOrder
            ? { code: openOrder.code, customer: openOrder.customer, totalAmount: calcOrderTotal(openOrder.items) }
            : undefined
        }
        onAnswer={(payment) => openOrder && handleHandOver(openOrder, payment)}
        onClose={() => setIsPaymentOpen(false)}
      />

      <AlertDialog
        open={handOver.isError}
        title={SHIPMENT_HANDOVER_TEXT.errorTitle}
        description={SHIPMENT_HANDOVER_TEXT.error}
        dismissLabel={SHIPMENT_HANDOVER_TEXT.errorDismiss}
        onClose={handOver.reset}
      />

      <OrderSlipDialog order={slipOrder} onClose={() => setSlipOrder(null)} />
    </MainLayout>
  )
}
