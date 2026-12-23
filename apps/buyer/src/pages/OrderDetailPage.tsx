import { useNavigate, useParams } from 'react-router-dom'
import { formatDateTime } from '@oms/shared/lib/format'
import type { OrdersLocationState } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { useToast } from '@oms/ui/hooks/useToast'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { OrderForm } from '@/components/organisms/OrderForm'
import { OrderInfoCard } from '@/components/organisms/OrderInfoCard'
import { OrderItemList } from '@/components/organisms/OrderItemList'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useMyOrder, useUpdateOrder } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { orderListPath } from '@/lib/navigation'
import { EDIT_ORDER_TEXT, ORDER_DETAIL_TEXT } from '@/lib/orderMessages'
import { isEditable } from '@/lib/orders'
import type { EditableOrder, OrderInput } from '@/types/order'

/** Засаж болох захиалга бол форм, бусад үед зөвхөн харах дэлгэц. */
export default function OrderDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { data: order, isError: isOrderError } = useMyOrder(id)
  const { data: products, isError: isProductsError } = useProducts()
  // Энд байрлана: алдааны дараа захиалга засах боломжгүй болж форм солигдсон ч мэдэгдэл үлдэнэ.
  const updateOrder = useUpdateOrder(id)

  const save = (input: OrderInput) =>
    updateOrder.mutate(input, {
      onSuccess: () => {
        toast.success(EDIT_ORDER_TEXT.success)
        navigate(orderListPath, { state: { highlightId: id } satisfies OrdersLocationState })
      },
    })

  const editable = order !== undefined && isEditable(order)
  const isError = isOrderError || (editable && isProductsError)

  return (
    <>
      {editable && products ? (
        <OrderEditor key={order.id} order={order} products={products} isSaving={updateOrder.isPending} onSave={save} />
      ) : (
        <MainLayout
          header={
            <PageHeader
              title={ORDER_DETAIL_TEXT.title}
              backTo={orderListPath}
              backLabel={ORDER_DETAIL_TEXT.backLabel}
              backState={{ highlightId: id } satisfies OrdersLocationState}
            />
          }
          bottomNav={null}
        >
          {order && !editable ? (
            <>
              <OrderInfoCard order={order} />
              <OrderItemList items={order.items} />
            </>
          ) : (
            <StatusMessage tone={isError ? 'error' : 'muted'}>
              {isError ? ORDER_DETAIL_TEXT.loadError : ORDER_DETAIL_TEXT.loading}
            </StatusMessage>
          )}
        </MainLayout>
      )}

      <AlertDialog
        open={updateOrder.isError}
        title={EDIT_ORDER_TEXT.errorTitle}
        description={EDIT_ORDER_TEXT.error}
        dismissLabel={EDIT_ORDER_TEXT.errorDismiss}
        onClose={updateOrder.reset}
      />
    </>
  )
}

interface OrderEditorProps {
  order: EditableOrder
  products: Product[]
  isSaving: boolean
  onSave: (input: OrderInput) => void
}

function OrderEditor({ order, products, isSaving, onSave }: OrderEditorProps) {
  const draft = useOrderDraft(products, order)

  return (
    <MainLayout
      header={
        <PageHeader
          title={EDIT_ORDER_TEXT.title}
          subtitle={`#${order.code} • ${formatDateTime(order.createdAt)}`}
          backTo={orderListPath}
          backLabel={ORDER_DETAIL_TEXT.backLabel}
          backState={{ highlightId: order.id } satisfies OrdersLocationState}
          action={<OrderStatusBadge status={order.status} />}
        />
      }
      bottomNav={
        <OrderSummaryBar
          lines={draft.validLines}
          submitLabel={isSaving ? EDIT_ORDER_TEXT.submitting : EDIT_ORDER_TEXT.submit}
          onSubmit={() => onSave(draft.toInput())}
          disabled={!draft.canSubmit || isSaving}
        />
      }
    >
      <OrderForm draft={draft} products={products} disabled={isSaving} />
    </MainLayout>
  )
}
