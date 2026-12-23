import { useNavigate, useParams } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { HandoverPaymentDialog } from '@/components/organisms/HandoverPaymentDialog'
import { OrderForm } from '@/components/organisms/OrderForm'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { OrderFormLayout } from '@/components/templates/OrderFormLayout'
import { useSelectableCustomers } from '@/hooks/useCustomers'
import { useOrderEditor } from '@/hooks/useOrderEditor'
import { useOrder } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { useToast } from '@/hooks/useToast'
import { formatDateTime } from '@/lib/format'
import { EDIT_ORDER_TEXT } from '@/lib/orderMessages'
import { calcOrderTotal } from '@/lib/orders'
import type { Customer } from '@/types/customer'
import type { Order, OrdersLocationState } from '@/types/order'
import type { Product } from '@/types/product'

const LIST_PATH = '/orders'

export default function OrderEditPage() {
  const { id = '' } = useParams()
  const { data: order, isPending: isOrderPending } = useOrder(id)
  const { data: customers, isPending: isCustomersPending } = useSelectableCustomers()
  const { data: products, isPending: isProductsPending } = useProducts()

  if (order && customers && products) {
    return <OrderEditor key={order.id} order={order} customers={customers} products={products} />
  }

  return (
    <OrderFormLayout
      title={EDIT_ORDER_TEXT.title}
      subtitle={EDIT_ORDER_TEXT.subtitle}
      backTo={LIST_PATH}
      backLabel={EDIT_ORDER_TEXT.backLabel}
    >
      {isOrderPending || isCustomersPending || isProductsPending ? (
        <StatusMessage>{EDIT_ORDER_TEXT.loading}</StatusMessage>
      ) : (
        <StatusMessage tone="error">{EDIT_ORDER_TEXT.loadError}</StatusMessage>
      )}
    </OrderFormLayout>
  )
}

interface OrderEditorProps {
  order: Order
  customers: Customer[]
  products: Product[]
}

function OrderEditor({ order, customers, products }: OrderEditorProps) {
  const navigate = useNavigate()
  const toast = useToast()
  const {
    draft,
    readOnly,
    allCustomers,
    customer,
    lines,
    nextStep,
    submit,
    updateOrder,
    isHandoverPaymentOpen,
    answerHandover,
    cancelHandover,
  } = useOrderEditor({
    order,
    customers,
    products,
    onSaved: (saved, step) => {
      toast.success(step?.success ?? EDIT_ORDER_TEXT.success)
      navigate(LIST_PATH, { state: { highlightId: saved.id } satisfies OrdersLocationState })
    },
  })

  return (
    <OrderFormLayout
      title={readOnly ? EDIT_ORDER_TEXT.viewTitle : EDIT_ORDER_TEXT.title}
      subtitle={formatDateTime(order.createdAt)}
      backTo={LIST_PATH}
      backLabel={EDIT_ORDER_TEXT.backLabel}
      status={draft.status}
      summary={
        <OrderSummaryBar
          lines={lines}
          submitLabel={updateOrder.isPending ? EDIT_ORDER_TEXT.submittingLabel : EDIT_ORDER_TEXT.submitLabel}
          onSubmit={readOnly ? undefined : () => submit()}
          nextAction={nextStep && { label: nextStep.label, onClick: () => submit(nextStep) }}
          disabled={lines.length === 0 || updateOrder.isPending}
        />
      }
    >
      <OrderForm
        draft={draft}
        customers={allCustomers}
        customer={customer}
        products={products}
        lines={lines}
        orderCode={order.code}
        readOnly={readOnly}
        className={nextStep && 'pb-6'} // хоёр мөр болсон доод хэсэгт сүүлийн товч халхлагдахгүй
      />

      <HandoverPaymentDialog
        summary={isHandoverPaymentOpen ? { code: order.code, customer, totalAmount: calcOrderTotal(lines) } : undefined}
        onAnswer={answerHandover}
        onClose={cancelHandover}
      />

      <AlertDialog
        open={updateOrder.isError}
        title={EDIT_ORDER_TEXT.errorTitle}
        description={EDIT_ORDER_TEXT.error}
        dismissLabel={EDIT_ORDER_TEXT.errorDismiss}
        onClose={updateOrder.reset}
      />
    </OrderFormLayout>
  )
}
