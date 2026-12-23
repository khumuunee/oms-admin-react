import { useState } from 'react'
import type { Customer } from '@oms/shared/types/customer'
import type { OrderLine } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { AddOrderItemSheet } from '@/components/organisms/AddOrderItemSheet'
import { OrderCustomerSection } from '@/components/organisms/OrderCustomerSection'
import { OrderDetailsSection } from '@/components/organisms/OrderDetailsSection'
import { OrderItemsSection } from '@/components/organisms/OrderItemsSection'
import type { OrderDraft } from '@/hooks/useOrderDraft'

export interface OrderFormProps {
  draft: OrderDraft
  customers: Customer[]
  customer: Customer
  products: Product[]
  lines: OrderLine[]
  orderCode?: string
  /** Зөвхөн харах горим: бүх талбар түгжигдэнэ. */
  readOnly?: boolean
  /** Харилцагч (зах, лангуу)-г түгжинэ. */
  lockCustomer?: boolean
  /** Захиалгын төлөвийг түгжинэ. */
  lockStatus?: boolean
  className?: string
}

/** Захиалга үүсгэх / засах хуудасны нийтлэг форм. Төлөвийг `useOrderDraft` эзэмшинэ. */
export function OrderForm({
  draft,
  customers,
  customer,
  products,
  lines,
  orderCode,
  readOnly = false,
  lockCustomer = false,
  lockStatus = false,
  className = '',
}: OrderFormProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const available = products.filter((p) => p.inStock)

  return (
    <>
      {/* fieldset disabled: доторх бүх талбар, товчийг нэг дор түгжинэ */}
      <fieldset disabled={readOnly} className={`flex min-w-0 flex-col gap-4 ${className}`}>
        <OrderCustomerSection
          customers={customers}
          selected={customer}
          onSelect={draft.setCustomerId}
          orderCode={orderCode}
          locked={lockCustomer}
        />
        <OrderDetailsSection
          status={draft.status}
          onStatusChange={draft.setStatus}
          paymentStatus={draft.paymentStatus}
          onPaymentStatusChange={draft.setPaymentStatus}
          note={draft.note}
          onNoteChange={draft.setNote}
          statusLocked={lockStatus}
        />
        <OrderItemsSection
          lines={lines}
          onQuantityChange={draft.setQuantity}
          onRemove={draft.removeItem}
          onAdd={() => setIsPickerOpen(true)}
          readOnly={readOnly}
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
