import { Plus } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { OrderFilters } from '@/components/organisms/OrderFilters'
import { OrderList } from '@/components/organisms/OrderList'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useOrderFilters } from '@/hooks/useOrderFilters'
import { useOrders, useUpdateOrderStatus } from '@/hooks/useOrders'
import { useToast } from '@/hooks/useToast'
import { ORDER_PAGE_TEXT } from '@/lib/orderMessages'
import { ORDER_STATUS_OPTIONS } from '@/lib/orders'
import { buttonClasses } from '@/lib/styles'
import type { OrdersLocationState, OrderStatus } from '@/types/order'

const orderDetailPath = (id: string) => `/orders/${id}`

export default function OrdersPage() {
  const { data: orders = [], isPending, isError } = useOrders()
  const updateStatus = useUpdateOrderStatus()
  const { filters, updateFilter, filtered } = useOrderFilters(orders)
  const toast = useToast()
  const navigate = useNavigate()
  const { state } = useLocation()
  const highlightId = (state as OrdersLocationState | null)?.highlightId

  const changeStatus = (id: string, status: OrderStatus) => {
    updateStatus.mutateAsync({ id, status }).catch(() => toast.error(ORDER_PAGE_TEXT.statusError))
  }

  return (
    <MainLayout
      header={
        <PageHeader
          title={ORDER_PAGE_TEXT.title}
          badge={`${filtered.length} ${ORDER_PAGE_TEXT.countSuffix}`}
          action={
            <Link to="/orders/new" className={buttonClasses('primary')}>
              <Plus size={16} aria-hidden="true" />
              {ORDER_PAGE_TEXT.createLabel}
            </Link>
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
          highlightId={highlightId}
          // state-ийг цэвэрлэнэ: refresh / буцах үед дахин тодрохгүй
          onHighlightEnd={() => navigate('.', { replace: true, state: null, preventScrollReset: true })}
          updatingId={updateStatus.isPending ? updateStatus.variables.id : undefined}
        />
      )}
    </MainLayout>
  )
}
