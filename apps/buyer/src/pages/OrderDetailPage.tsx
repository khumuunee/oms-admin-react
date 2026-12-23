import { useParams } from 'react-router-dom'
import type { OrdersLocationState } from '@oms/shared/types/order'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { OrderInfoCard } from '@/components/organisms/OrderInfoCard'
import { OrderItemList } from '@/components/organisms/OrderItemList'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useMyOrder } from '@/hooks/useOrders'
import { orderListPath } from '@/lib/navigation'
import { ORDER_DETAIL_TEXT } from '@/lib/orderMessages'

export default function OrderDetailPage() {
  const { id = '' } = useParams()
  const { data: order, isError } = useMyOrder(id)

  return (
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
      {order ? (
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
  )
}
