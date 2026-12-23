import { FilePlus, ReceiptText } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import type { OrdersLocationState } from '@oms/shared/types/order'
import { buttonClasses, iconButtonClasses } from '@oms/ui/lib/styles'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { OrderCard } from '@/components/organisms/OrderCard'
import { OrderFilters } from '@/components/organisms/OrderFilters'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useOrderFilters } from '@/hooks/useOrderFilters'
import { useMyOrders } from '@/hooks/useOrders'
import { orderCreatePath, orderDetailPath } from '@/lib/navigation'
import { EMPTY_FILTERED_ORDERS, EMPTY_ORDERS, ORDER_PAGE_TEXT } from '@/lib/orderMessages'

export default function OrdersPage() {
  const { data: orders = [], isPending, isError } = useMyOrders()
  const { filters, updateFilter, filtered } = useOrderFilters(orders)
  const navigate = useNavigate()
  const { state } = useLocation()
  const highlightId = (state as OrdersLocationState | null)?.highlightId

  return (
    <MainLayout
      header={
        <PageHeader
          title={ORDER_PAGE_TEXT.title}
          badge={`${filtered.length} ${ORDER_PAGE_TEXT.countSuffix}`}
          action={
            <Link
              to={orderCreatePath}
              aria-label={ORDER_PAGE_TEXT.createLabel}
              title={ORDER_PAGE_TEXT.createLabel}
              className={iconButtonClasses('primary', 'lg')}
            >
              <FilePlus size={22} aria-hidden="true" />
            </Link>
          }
        />
      }
    >
      <OrderFilters filters={filters} onChange={updateFilter} />

      {isPending ? (
        <StatusMessage>{ORDER_PAGE_TEXT.loading}</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">{ORDER_PAGE_TEXT.loadError}</StatusMessage>
      ) : orders.length === 0 ? (
        <EmptyState
          icon={ReceiptText}
          variant="prominent"
          title={EMPTY_ORDERS.title}
          description={EMPTY_ORDERS.description}
          action={
            <Link to={orderCreatePath} className={`${buttonClasses()} w-full`}>
              {EMPTY_ORDERS.actionLabel}
            </Link>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState icon={ReceiptText} title={EMPTY_FILTERED_ORDERS.title} description={EMPTY_FILTERED_ORDERS.description} />
      ) : (
        <section aria-label={ORDER_PAGE_TEXT.listLabel} className="grid grid-cols-1 gap-3">
          {filtered.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              detailTo={orderDetailPath(order.id)}
              isHighlighted={order.id === highlightId}
              // state-ийг цэвэрлэнэ: refresh / буцах үед дахин тодрохгүй
              onHighlightEnd={() => navigate('.', { replace: true, state: null, preventScrollReset: true })}
            />
          ))}
        </section>
      )}
    </MainLayout>
  )
}
