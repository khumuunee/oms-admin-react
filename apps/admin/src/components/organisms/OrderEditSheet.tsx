import { X } from 'lucide-react'
import { formatDateTime } from '@oms/shared/lib/format'
import type { Customer } from '@oms/shared/types/customer'
import type { Order } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { iconButtonClasses } from '@oms/ui/lib/styles'
import { OrderStatusBadge } from '@oms/ui/molecules/OrderStatusBadge'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { Modal } from '@oms/ui/organisms/Modal'
import { OrderForm } from '@/components/organisms/OrderForm'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { useOrderEditor } from '@/hooks/useOrderEditor'
import { EDIT_ORDER_TEXT, ORDER_EDIT_SHEET_TEXT } from '@/lib/orderMessages'

export interface OrderEditSheetProps {
  /** `null` бол хаалттай */
  order: Order | null
  customers: Customer[]
  products: Product[]
  onClose: () => void
  onSaved: (order: Order) => void
}

const TITLE_ID = 'order-edit-sheet-title'

/**
 * Захиалга засах хуудастай ижил формыг доороос гарах sheet-д харуулна.
 * Харилцагч, төлөв түгжээтэй; хаахад хадгалаагүй өөрчлөлт устна.
 */
export function OrderEditSheet({ order, onClose, ...rest }: OrderEditSheetProps) {
  return (
    <Modal open={order !== null} onClose={onClose} labelledBy={TITLE_ID} placement="bottom" className="overflow-hidden">
      {order && <OrderEditSheetContent key={order.id} order={order} onClose={onClose} {...rest} />}
    </Modal>
  )
}

interface OrderEditSheetContentProps extends Omit<OrderEditSheetProps, 'order'> {
  order: Order
}

function OrderEditSheetContent({ order, customers, products, onClose, onSaved }: OrderEditSheetContentProps) {
  const { draft, readOnly, allCustomers, customer, lines, submit, updateOrder } = useOrderEditor({
    order,
    customers,
    products,
    onSaved: (saved) => onSaved(saved),
  })

  return (
    <div className="flex max-h-[90dvh] flex-col">
      <header className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
        <div className="flex min-w-0 flex-col">
          <h2 id={TITLE_ID} className="truncate font-headline text-lg leading-6 font-bold tracking-tight text-slate-900">
            {readOnly ? EDIT_ORDER_TEXT.viewTitle : EDIT_ORDER_TEXT.title}
          </h2>
          <span className="truncate text-xs text-slate-500 tabular-nums">{formatDateTime(order.createdAt)}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <OrderStatusBadge status={draft.status} />
          <button type="button" onClick={onClose} aria-label={ORDER_EDIT_SHEET_TEXT.closeLabel} className={iconButtonClasses('muted')}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-4 py-4">
        <OrderForm
          draft={draft}
          customers={allCustomers}
          customer={customer}
          products={products}
          lines={lines}
          orderCode={order.code}
          readOnly={readOnly}
          lockCustomer
          lockStatus
        />
      </div>

      <OrderSummaryBar
        position="sticky"
        lines={lines}
        submitLabel={updateOrder.isPending ? EDIT_ORDER_TEXT.submittingLabel : EDIT_ORDER_TEXT.submitLabel}
        onSubmit={readOnly ? undefined : () => submit()}
        disabled={lines.length === 0 || updateOrder.isPending}
      />

      <AlertDialog
        open={updateOrder.isError}
        title={EDIT_ORDER_TEXT.errorTitle}
        description={EDIT_ORDER_TEXT.error}
        dismissLabel={EDIT_ORDER_TEXT.errorDismiss}
        onClose={updateOrder.reset}
      />
    </div>
  )
}
