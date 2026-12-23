import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toOrderLines, calcOrderTotal } from '@oms/shared/lib/orders'
import type { OrdersLocationState } from '@oms/shared/types/order'
import { useToast } from '@oms/ui/hooks/useToast'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { HandoverPaymentDialog } from '@/components/organisms/HandoverPaymentDialog'
import { OrderForm } from '@/components/organisms/OrderForm'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { OrderFormLayout } from '@/components/templates/OrderFormLayout'
import { useSelectableCustomers } from '@/hooks/useCustomers'
import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useCreateOrder, useNextOrderCode } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { draftToOrderInput } from '@/lib/orderForm'
import { CREATE_ORDER_TEXT } from '@/lib/orderMessages'
import { needsHandoverPayment } from '@/lib/orders'
import type { HandoverPayment } from '@/types/order'

const LIST_PATH = '/orders'

export default function OrderCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const customersQuery = useSelectableCustomers()
  const productsQuery = useProducts()
  const { data: orderCode } = useNextOrderCode()
  const createOrder = useCreateOrder()
  const draft = useOrderDraft()
  const [isHandoverPaymentOpen, setIsHandoverPaymentOpen] = useState(false)

  const customers = customersQuery.data ?? []
  const products = productsQuery.data ?? []
  const customer = customers.find((c) => c.id === draft.customerId) ?? customers[0]
  const isPending = customersQuery.isPending || productsQuery.isPending
  const isReady = !isPending && productsQuery.data !== undefined && customer !== undefined
  const lines = toOrderLines(draft.items, products)

  /** «Шууд төлөх» захиалгыг «Хүлээлцсэн» төлөвтэй үүсгэхэд эхлээд төлбөрийг асууна. */
  const submit = (payment?: HandoverPayment) => {
    if (!customer || lines.length === 0) return
    const paymentStatus = payment ?? draft.paymentStatus
    if (needsHandoverPayment(draft.status, paymentStatus)) {
      setIsHandoverPaymentOpen(true)
      return
    }
    setIsHandoverPaymentOpen(false)
    createOrder.mutate(draftToOrderInput({ ...draft, paymentStatus }, customer.id, lines), {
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
            onSubmit={() => submit()}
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

      <HandoverPaymentDialog
        summary={
          isHandoverPaymentOpen && customer ? { code: orderCode, customer, totalAmount: calcOrderTotal(lines) } : undefined
        }
        onAnswer={submit}
        onClose={() => setIsHandoverPaymentOpen(false)}
      />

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
