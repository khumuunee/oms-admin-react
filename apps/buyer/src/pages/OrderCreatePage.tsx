import { useNavigate } from 'react-router-dom'
import type { OrdersLocationState } from '@oms/shared/types/order'
import { useToast } from '@oms/ui/hooks/useToast'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { OrderForm } from '@/components/organisms/OrderForm'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useCreateOrder } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { orderListPath } from '@/lib/navigation'
import { CREATE_ORDER_TEXT } from '@/lib/orderMessages'

export default function OrderCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { data: products, isError } = useProducts()
  const createOrder = useCreateOrder()
  const draft = useOrderDraft(products ?? [])

  const submit = () =>
    createOrder.mutate(draft.toInput(), {
      onSuccess: ({ id }) => {
        toast.success(CREATE_ORDER_TEXT.success)
        navigate(orderListPath, { state: { highlightId: id } satisfies OrdersLocationState })
      },
    })

  return (
    <MainLayout
      header={<PageHeader title={CREATE_ORDER_TEXT.title} backTo={orderListPath} backLabel={CREATE_ORDER_TEXT.backLabel} />}
      bottomNav={
        products ? (
          <OrderSummaryBar
            lines={draft.validLines}
            submitLabel={createOrder.isPending ? CREATE_ORDER_TEXT.submitting : CREATE_ORDER_TEXT.submit}
            onSubmit={submit}
            disabled={!draft.canSubmit || createOrder.isPending}
          />
        ) : null
      }
    >
      {products ? (
        <OrderForm draft={draft} products={products} disabled={createOrder.isPending} />
      ) : (
        <StatusMessage tone={isError ? 'error' : 'muted'}>
          {isError ? CREATE_ORDER_TEXT.loadError : CREATE_ORDER_TEXT.loading}
        </StatusMessage>
      )}

      <AlertDialog
        open={createOrder.isError}
        title={CREATE_ORDER_TEXT.errorTitle}
        description={CREATE_ORDER_TEXT.error}
        dismissLabel={CREATE_ORDER_TEXT.errorDismiss}
        onClose={createOrder.reset}
      />
    </MainLayout>
  )
}
