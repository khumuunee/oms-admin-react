import { Package, Plus } from 'lucide-react'
import type { OrderLine } from '@oms/shared/types/order'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { OrderItemCard } from '@/components/organisms/OrderItemCard'
import { ORDER_ITEMS_TEXT } from '@/lib/orderMessages'

export interface OrderItemsSectionProps {
  lines: OrderLine[]
  onQuantityChange: (productId: string, quantity: number) => void
  onRemove: (productId: string) => void
  onAdd: () => void
  /** Нэмэх, хасах товчийг нууна. */
  readOnly?: boolean
  className?: string
}

/** Захиалгад орсон бараанууд + "Бараа нэмэх" товч. */
export function OrderItemsSection({
  lines,
  onQuantityChange,
  onRemove,
  onAdd,
  readOnly = false,
  className = '',
}: OrderItemsSectionProps) {
  return (
    <section aria-label={ORDER_ITEMS_TEXT.title} className={`flex flex-col gap-3 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base leading-[22px] font-semibold text-slate-900">{ORDER_ITEMS_TEXT.title}</h2>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {lines.length} {ORDER_ITEMS_TEXT.typesUnit}
        </span>
      </div>

      {lines.length === 0 ? (
        <EmptyState
          icon={Package}
          title={ORDER_ITEMS_TEXT.emptyTitle}
          description={ORDER_ITEMS_TEXT.emptyDescription}
        />
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {lines.map((line) => (
            <OrderItemCard
              key={line.productId}
              line={line}
              onQuantityChange={(quantity) => onQuantityChange(line.productId, quantity)}
              onRemove={() => onRemove(line.productId)}
              readOnly={readOnly}
            />
          ))}
        </div>
      )}

      {!readOnly && (
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-blue-600 transition-colors duration-150 ease-out hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          <Plus size={16} aria-hidden="true" />
          {ORDER_ITEMS_TEXT.addLabel}
        </button>
      )}
    </section>
  )
}
