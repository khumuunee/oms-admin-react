import { useState } from 'react'
import { X } from 'lucide-react'
import { MAX_ITEM_QUANTITY, MIN_ITEM_QUANTITY } from '@oms/shared/lib/orders'
import { ALL_CATEGORIES, toCategoryOptions } from '@oms/shared/lib/products'
import type { OrderItemInput } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { Button } from '@oms/ui/atoms/Button'
import { IconButton } from '@oms/ui/atoms/IconButton'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { SelectField } from '@oms/ui/molecules/SelectField'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { Modal } from '@oms/ui/organisms/Modal'
import { ProductPickRow } from '@oms/ui/molecules/ProductPickRow'
import { ADD_ORDER_ITEM_TEXT } from '@/lib/orderMessages'

export interface AddOrderItemSheetProps {
  open: boolean
  /** Захиалах боломжтой бараанууд */
  products: Product[]
  /** Захиалгад одоо байгаа бараанууд: сонгогдсон, тоотойгоо харагдана */
  items: OrderItemInput[]
  /** `selected`: `products`-оос сонгосон бүх бараа (өмнө нь захиалгад байсныг оруулаад) */
  onSubmit: (selected: OrderItemInput[]) => void
  onClose: () => void
}

const TITLE_ID = 'add-order-item-sheet-title'

/** Захиалгад олон барааг тоотой нь нэг дор нэмэх bottom sheet. */
export function AddOrderItemSheet({ open, onClose, ...rest }: AddOrderItemSheetProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy={TITLE_ID} placement="bottom">
      {/* Modal хаагдахад unmount болж хайлт, ангилал, сонголт цэвэрлэгдэнэ */}
      <ProductPicker onClose={onClose} {...rest} />
    </Modal>
  )
}

function ProductPicker({ products, items, onSubmit, onClose }: Omit<AddOrderItemSheetProps, 'open'>) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(ALL_CATEGORIES)
  const [selected, setSelected] = useState(items)
  const isAvailable = ({ productId }: OrderItemInput) => products.some((p) => p.id === productId)
  const current = items.filter(isAvailable)
  const chosen = selected.filter(isAvailable)
  const isChanged =
    chosen.length !== current.length ||
    chosen.some((c) => !current.some((i) => i.productId === c.productId && i.quantity === c.quantity))

  const toggle = (productId: string) =>
    setSelected((prev) =>
      prev.some((i) => i.productId === productId)
        ? prev.filter((i) => i.productId !== productId)
        : [...prev, { productId, quantity: MIN_ITEM_QUANTITY }],
    )
  const setQuantity = (productId: string, quantity: number) =>
    setSelected((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)))

  // Зөвхөн нэмэх боломжтой бараатай ангиллууд
  const categoryOptions = toCategoryOptions([...new Set(products.map((p) => p.category))])
  const query = search.trim().toLowerCase()
  const visible = products.filter(
    (p) => (category === ALL_CATEGORIES || p.category === category) && p.name.toLowerCase().includes(query),
  )

  return (
    <div className="flex max-h-[85dvh] flex-col gap-3 p-4">
      <header className="flex items-center justify-between gap-2">
        <h2 id={TITLE_ID} className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900">
          {ADD_ORDER_ITEM_TEXT.title}
        </h2>
        <IconButton
          icon={X}
          label={ADD_ORDER_ITEM_TEXT.closeLabel}
          onClick={onClose}
          className="border border-slate-200"
        />
      </header>

      <SelectField
        value={category}
        options={categoryOptions}
        onChange={setCategory}
        label={ADD_ORDER_ITEM_TEXT.categoryLabel}
      />
      <SearchBar value={search} onChange={setSearch} placeholder={ADD_ORDER_ITEM_TEXT.searchPlaceholder} />

      {visible.length === 0 ? (
        <StatusMessage>{ADD_ORDER_ITEM_TEXT.empty}</StatusMessage>
      ) : (
        <div className="flex min-h-0 flex-col gap-2 overflow-y-auto">
          {visible.map((product) => (
            <ProductPickRow
              key={product.id}
              product={product}
              unit={ADD_ORDER_ITEM_TEXT.boxUnit}
              quantity={chosen.find((i) => i.productId === product.id)?.quantity}
              onToggle={() => toggle(product.id)}
              onQuantityChange={(quantity) => setQuantity(product.id, quantity)}
              quantityLabel={ADD_ORDER_ITEM_TEXT.quantityLabel}
              decreaseLabel={ADD_ORDER_ITEM_TEXT.decreaseLabel}
              increaseLabel={ADD_ORDER_ITEM_TEXT.increaseLabel}
              min={MIN_ITEM_QUANTITY}
              max={MAX_ITEM_QUANTITY}
              className="shrink-0"
            />
          ))}
        </div>
      )}

      <Button disabled={!isChanged} onClick={() => onSubmit(chosen)} className="w-full shrink-0">
        {current.length > 0 ? ADD_ORDER_ITEM_TEXT.updateLabel : ADD_ORDER_ITEM_TEXT.addLabel} ({chosen.length}{' '}
        {ADD_ORDER_ITEM_TEXT.countUnit})
      </Button>
    </div>
  )
}
