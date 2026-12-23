import { useState } from 'react'
import type { Product } from '@oms/shared/types/product'
import { AddOrderItemSheet } from '@/components/organisms/AddOrderItemSheet'
import { BlockedItemsNotice } from '@/components/organisms/BlockedItemsNotice'
import { OrderDetailsSection } from '@/components/organisms/OrderDetailsSection'
import { OrderItemsSection } from '@/components/organisms/OrderItemsSection'
import type { OrderDraft } from '@/hooks/useOrderDraft'

export interface OrderFormProps {
  draft: OrderDraft
  products: Product[]
  /** Илгээж байх үед бүх талбарыг түгжинэ. */
  disabled: boolean
}

/** Захиалга үүсгэх / засах хуудасны нийтлэг форм. Төлөвийг `useOrderDraft` эзэмшинэ. */
export function OrderForm({ draft, products, disabled }: OrderFormProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const available = products.filter((p) => p.inStock)

  return (
    <>
      <fieldset disabled={disabled} className="flex min-w-0 flex-col gap-4">
        {draft.blockedIds.length > 0 && <BlockedItemsNotice onRemove={() => draft.removeItems(draft.blockedIds)} />}
        <OrderDetailsSection
          payment={draft.payment}
          onPaymentChange={draft.setPayment}
          note={draft.note}
          onNoteChange={draft.setNote}
        />
        <OrderItemsSection
          lines={draft.lines}
          blockedIds={draft.blockedIds}
          onQuantityChange={draft.setQuantity}
          onRemove={(productId) => draft.removeItems([productId])}
          onAdd={() => setIsPickerOpen(true)}
        />
      </fieldset>

      <AddOrderItemSheet
        open={isPickerOpen}
        products={available}
        items={draft.items}
        onSubmit={(selected) => {
          draft.applySelection(
            selected,
            available.map((p) => p.id),
          )
          setIsPickerOpen(false)
        }}
        onClose={() => setIsPickerOpen(false)}
      />
    </>
  )
}
