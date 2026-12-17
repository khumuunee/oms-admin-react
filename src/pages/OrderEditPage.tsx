import { useNavigate, useParams } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { OrderForm } from '@/components/organisms/OrderForm'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { OrderFormLayout } from '@/components/templates/OrderFormLayout'
import { useCustomers } from '@/hooks/useCustomers'
import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useOrder, useUpdateOrder } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { useToast } from '@/hooks/useToast'
import { formatDateTime } from '@/lib/format'
import { ORDER_NEXT_STEPS, draftToOrderInput, orderToDraftValues, toOrderLines } from '@/lib/orderForm'
import { EDIT_ORDER_TEXT } from '@/lib/orderMessages'
import type { Customer } from '@/types/customer'
import type { Order, OrderNextStep, OrdersLocationState } from '@/types/order'
import type { Product } from '@/types/product'

const LIST_PATH = '/orders'

export default function OrderEditPage() {
  const { id = '' } = useParams()
  const { data: order, isPending: isOrderPending } = useOrder(id)
  const { data: customers, isPending: isCustomersPending } = useCustomers()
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
  const updateOrder = useUpdateOrder()
  const draft = useOrderDraft(orderToDraftValues(order))

  // Хүлээлцсэн захиалгыг зөвхөн харна (засах бол эхлээд жагсаалтаас "Буцаах").
  const readOnly = order.status === 'handed-over'
  // Жагсаалтаас хасагдсан харилцагч өөр хүнээр солигдохоос сэргийлж захиалгынхыг нь нэмнэ.
  const allCustomers = customers.some((c) => c.id === order.customer.id) ? customers : [order.customer, ...customers]
  const customer = allCustomers.find((c) => c.id === draft.customerId) ?? order.customer
  const lines = toOrderLines(draft.items, products, order.items)

  const nextStep = ORDER_NEXT_STEPS[order.status]

  /** Формын өөрчлөлтийг хадгална; `step` өгвөл төлөвийг нь хамт шилжүүлнэ. */
  const submit = (step?: OrderNextStep) => {
    if (lines.length === 0) return
    updateOrder.mutate(
      { id: order.id, input: draftToOrderInput({ note: draft.note, status: step?.status ?? draft.status }, customer.id, lines) },
      {
        onSuccess: () => {
          toast.success(step?.success ?? EDIT_ORDER_TEXT.success)
          navigate(LIST_PATH, { state: { highlightId: order.id } satisfies OrdersLocationState })
        },
      },
    )
  }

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
