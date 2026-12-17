import { useNavigate } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { OrderForm } from '@/components/organisms/OrderForm'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { OrderFormLayout } from '@/components/templates/OrderFormLayout'
import { useCustomers } from '@/hooks/useCustomers'
import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useCreateOrder, useNextOrderCode } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { useToast } from '@/hooks/useToast'
import { draftToOrderInput, toOrderLines } from '@/lib/orderForm'
import { CREATE_ORDER_TEXT } from '@/lib/orderMessages'
import type { OrdersLocationState } from '@/types/order'

const LIST_PATH = '/orders'

export default function OrderCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const customersQuery = useCustomers()
  const productsQuery = useProducts()
  const { data: orderCode } = useNextOrderCode()
  const createOrder = useCreateOrder()
  const draft = useOrderDraft()

  const customers = customersQuery.data ?? []
  const products = productsQuery.data ?? []
  const customer = customers.find((c) => c.id === draft.customerId) ?? customers[0]
  const isPending = customersQuery.isPending || productsQuery.isPending
  const isReady = !isPending && productsQuery.data !== undefined && customer !== undefined
  const lines = toOrderLines(draft.items, products)

  const submit = () => {
    if (!customer || lines.length === 0) return
    createOrder.mutate(draftToOrderInput(draft, customer.id, lines), {
      onSuccess: (order) => {
        toast.success(CREATE_ORDER_TEXT.success)
        navigate(LIST_PATH, { state: { highlightId: order.id } satisfies OrdersLocationState })
      },
    })
  }

  return (
    <OrderFormLayout
      title={CREATE_ORDER_TEXT.title}
      subtitle={CREATE_ORDER_TEXT.subtitle}
      backTo={LIST_PATH}
      backLabel={CREATE_ORDER_TEXT.backLabel}
      status={draft.status}
      summary={
        isReady && (
          <OrderSummaryBar
            lines={lines}
            submitLabel={createOrder.isPending ? CREATE_ORDER_TEXT.submittingLabel : CREATE_ORDER_TEXT.submitLabel}
            onSubmit={submit}
            disabled={lines.length === 0 || createOrder.isPending}
          />
        )
      }
    >
      {isPending ? (
        <StatusMessage>{CREATE_ORDER_TEXT.loading}</StatusMessage>
      ) : !isReady ? (
        <StatusMessage tone="error">{CREATE_ORDER_TEXT.loadError}</StatusMessage>
      ) : (
        <OrderForm
          draft={draft}
          customers={customers}
          customer={customer}
          products={products}
          lines={lines}
          orderCode={orderCode}
        />
      )}

      <AlertDialog
        open={createOrder.isError}
        title={CREATE_ORDER_TEXT.errorTitle}
        description={CREATE_ORDER_TEXT.error}
        dismissLabel={CREATE_ORDER_TEXT.errorDismiss}
        onClose={createOrder.reset}
      />
    </OrderFormLayout>
  )
}
