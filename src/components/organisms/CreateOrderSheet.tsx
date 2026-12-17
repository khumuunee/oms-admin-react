import { useId, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { IconButton } from '@/components/atoms/IconButton'
import { FormField } from '@/components/molecules/FormField'
import { LabeledTotal } from '@/components/molecules/LabeledTotal'
import { ProductQuantityRow } from '@/components/molecules/ProductQuantityRow'
import { SelectField } from '@/components/molecules/SelectField'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { Modal } from '@/components/organisms/Modal'
import { CREATE_ORDER_TEXT } from '@/lib/orderMessages'
import { calcOrderTotal } from '@/lib/orders'
import type { Customer } from '@/types/customer'
import type { OrderInput } from '@/types/order'
import type { Product } from '@/types/product'

export interface CreateOrderSheetProps {
  open: boolean
  customers: Customer[]
  /** Захиалах боломжтой бараанууд */
  products: Product[]
  onSubmit: (input: OrderInput) => void
  onClose: () => void
  isLoading?: boolean
  isLoadError?: boolean
  isSubmitting?: boolean
  isSubmitError?: boolean
  text?: typeof CREATE_ORDER_TEXT
}

const TITLE_ID = 'create-order-sheet-title'

/** Харилцагчийн өмнөөс захиалга үүсгэх bottom sheet. */
export function CreateOrderSheet({ open, onClose, ...rest }: CreateOrderSheetProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy={TITLE_ID} placement="bottom">
      {/* Modal хаагдахад unmount болж сонголтууд цэвэрлэгдэнэ */}
      <CreateOrderForm onClose={onClose} {...rest} />
    </Modal>
  )
}

function CreateOrderForm({
  customers,
  products,
  onSubmit,
  onClose,
  isLoading = false,
  isLoadError = false,
  isSubmitting = false,
  isSubmitError = false,
  text = CREATE_ORDER_TEXT,
}: Omit<CreateOrderSheetProps, 'open'>) {
  const [selectedCustomerId, setSelectedCustomerId] = useState('')
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const customerFieldId = useId()

  const customerId = selectedCustomerId || customers[0]?.id || ''
  const lines = products
    .map(({ id, boxPrice }) => ({ productId: id, boxPrice, quantity: quantities[id] ?? 0 }))
    .filter((line) => line.quantity > 0)
  const canSubmit = customerId !== '' && lines.length > 0 && !isSubmitting

  return (
    <form
      className="flex max-h-[85dvh] flex-col gap-3 p-4"
      onSubmit={(e) => {
        e.preventDefault()
        if (canSubmit) {
          onSubmit({ customerId, items: lines.map(({ productId, quantity }) => ({ productId, quantity })) })
        }
      }}
    >
      <header className="flex items-center justify-between gap-2">
        <h2 id={TITLE_ID} className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900">
          {text.title}
        </h2>
        <IconButton
          icon={X}
          label={text.closeLabel}
          onClick={onClose}
          className="border border-slate-200"
        />
      </header>

      {isLoading ? (
        <StatusMessage>{text.loading}</StatusMessage>
      ) : isLoadError ? (
        <StatusMessage tone="error">{text.loadError}</StatusMessage>
      ) : (
        <>
          <FormField label={text.customerLabel} htmlFor={customerFieldId}>
            <SelectField
              id={customerFieldId}
              value={customerId}
              options={customers.map((c) => ({ value: c.id, label: c.stallName }))}
              onChange={setSelectedCustomerId}
              label={text.customerLabel}
            />
          </FormField>

          <section aria-label={text.productsLabel} className="flex min-h-0 flex-col gap-2">
            <span className="text-sm font-semibold text-slate-900">{text.productsLabel}</span>
            {products.length === 0 ? (
              <StatusMessage>{text.noProducts}</StatusMessage>
            ) : (
              <div className="flex min-h-0 flex-col gap-2 overflow-y-auto">
                {products.map(({ id, name, boxPrice }) => (
                  <ProductQuantityRow
                    key={id}
                    name={name}
                    boxPrice={boxPrice}
                    unit={text.boxUnit}
                    quantity={quantities[id] ?? 0}
                    onQuantityChange={(quantity) => setQuantities((prev) => ({ ...prev, [id]: quantity }))}
                    decreaseLabel={text.decreaseLabel}
                    increaseLabel={text.increaseLabel}
                    className="shrink-0"
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* Toast нь <dialog>-ийн ард үлддэг тул алдааг цонхон дотор харуулна */}
      {isSubmitError && (
        <p role="alert" className="text-sm text-red-600">
          {text.submitError}
        </p>
      )}

      <footer className="flex items-center justify-between gap-3 border-t border-slate-200 pt-2">
        <LabeledTotal label={text.totalLabel} amount={calcOrderTotal(lines)} />
        <Button type="submit" disabled={!canSubmit} className="min-h-11 px-4 disabled:opacity-60">
          {isSubmitting ? text.submittingLabel : text.submitLabel}
        </Button>
      </footer>
    </form>
  )
}
