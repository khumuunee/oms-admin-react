import { useState } from 'react'
import { ChartColumn, FilePlus } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { calcOrderTotal, ORDER_STATUS_OPTIONS } from '@oms/shared/lib/orders'
import type { Order, OrdersLocationState, OrderStatus } from '@oms/shared/types/order'
import { useToast } from '@oms/ui/hooks/useToast'
import { iconButtonClasses } from '@oms/ui/lib/styles'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { HandoverPaymentDialog } from '@/components/organisms/HandoverPaymentDialog'
import { OrderFilters } from '@/components/organisms/OrderFilters'
import { OrderList } from '@/components/organisms/OrderList'
import { OrderSlipDialog } from '@/components/organisms/OrderSlipDialog'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useOrderFilters } from '@/hooks/useOrderFilters'
import { useOrders, useUpdateOrderStatus } from '@/hooks/useOrders'
import { ORDER_PAGE_TEXT } from '@/lib/orderMessages'
import { orderReportPath } from '@/lib/orderReport'
import { needsHandoverPayment } from '@/lib/orders'
import type { HandoverPayment } from '@/types/order'

const orderDetailPath = (id: string) => `/orders/${id}`

export default function OrdersPage() {
  const { data: orders = [], isPending, isError } = useOrders()
  const updateStatus = useUpdateOrderStatus()
  const { filters, updateFilter, filtered } = useOrderFilters(orders)
  const toast = useToast()
  const navigate = useNavigate()
  const { state } = useLocation()
  const highlightId = (state as OrdersLocationState | null)?.highlightId

  // Хүлээлцэхийн өмнө төлбөрийг нь асууж буй захиалга
  const [handoverOrderId, setHandoverOrderId] = useState<string | null>(null)
  const handoverOrder = orders.find((o) => o.id === handoverOrderId)

  // Падааныг нь хэвлэх гэж буй захиалга
  const [slipOrder, setSlipOrder] = useState<Order | null>(null)

  const changeStatus = (id: string, status: OrderStatus, payment?: HandoverPayment) => {
    const order = orders.find((o) => o.id === id)
    if (!payment && order && needsHandoverPayment(status, order.paymentStatus)) {
      setHandoverOrderId(id)
      return
    }
    setHandoverOrderId(null)
    updateStatus.mutateAsync({ id, status, payment }).catch(() => toast.error(ORDER_PAGE_TEXT.statusError))
  }

  return (
    <MainLayout
      header={
        <PageHeader
          title={ORDER_PAGE_TEXT.title}
          badge={`${filtered.length} ${ORDER_PAGE_TEXT.countSuffix}`}
          action={
            <div className="flex shrink-0 items-center gap-2">
              <Link
                to={orderReportPath}
                aria-label={ORDER_PAGE_TEXT.reportLabel}
                title={ORDER_PAGE_TEXT.reportLabel}
                className={iconButtonClasses('soft', 'lg')}
              >
                <ChartColumn size={22} aria-hidden="true" />
              </Link>
              <Link
                to="/orders/new"
                aria-label={ORDER_PAGE_TEXT.createLabel}
                title={ORDER_PAGE_TEXT.createLabel}
                className={iconButtonClasses('primary', 'lg')}
              >
                <FilePlus size={22} aria-hidden="true" />
              </Link>
            </div>
          }
        />
      }
    >
      <OrderFilters filters={filters} onChange={updateFilter} statusOptions={ORDER_STATUS_OPTIONS} />

      {isPending ? (
        <StatusMessage>{ORDER_PAGE_TEXT.loading}</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">{ORDER_PAGE_TEXT.loadError}</StatusMessage>
      ) : (
        <OrderList
          orders={filtered}
          getDetailPath={(o) => orderDetailPath(o.id)}
          onStatusChange={changeStatus}
          onPrint={setSlipOrder}
          highlightId={highlightId}
          // state-ийг цэвэрлэнэ: refresh / буцах үед дахин тодрохгүй
          onHighlightEnd={() => navigate('.', { replace: true, state: null, preventScrollReset: true })}
          updatingId={updateStatus.isPending ? updateStatus.variables.id : undefined}
        />
      )}

      <HandoverPaymentDialog
        summary={
          handoverOrder && {
            code: handoverOrder.code,
            customer: handoverOrder.customer,
            totalAmount: calcOrderTotal(handoverOrder.items),
          }
        }
        onAnswer={(payment) => handoverOrder && changeStatus(handoverOrder.id, 'handed-over', payment)}
        onClose={() => setHandoverOrderId(null)}
      />

      <OrderSlipDialog order={slipOrder} onClose={() => setSlipOrder(null)} />
    </MainLayout>
  )
}
