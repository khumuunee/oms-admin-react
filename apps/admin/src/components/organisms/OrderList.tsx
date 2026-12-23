import { ReceiptText } from 'lucide-react'
import type { Order, OrderStatus } from '@oms/shared/types/order'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { OrderCard } from '@/components/organisms/OrderCard'
import { EMPTY_ORDERS_CONTENT, ORDER_CARD_TEXT } from '@/lib/orderMessages'

export interface OrderListProps {
  orders: Order[]
  getDetailPath: (order: Order) => string
  onStatusChange: (id: string, status: OrderStatus) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  /** Төлөв нь яг одоо солигдож буй захиалгын id */
  updatingId?: string
  /** Scroll хийж очоод тодруулах захиалгын id */
  highlightId?: string
  onHighlightEnd?: () => void
  className?: string
}

export function OrderList({
  orders,
  getDetailPath,
  onStatusChange,
  onPrint,
  updatingId,
  highlightId,
  onHighlightEnd,
  className = 'grid grid-cols-1 gap-3',
}: OrderListProps) {
  if (orders.length === 0) {
    return (
      <EmptyState
        icon={ReceiptText}
        title={EMPTY_ORDERS_CONTENT.title}
        description={EMPTY_ORDERS_CONTENT.description}
      />
    )
  }

  return (
    <section aria-label={ORDER_CARD_TEXT.listLabel} className={className}>
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          detailTo={getDetailPath(order)}
          onStatusChange={onStatusChange}
          onPrint={onPrint}
          isUpdating={order.id === updatingId}
          isHighlighted={order.id === highlightId}
          onHighlightEnd={onHighlightEnd}
        />
      ))}
    </section>
  )
}
