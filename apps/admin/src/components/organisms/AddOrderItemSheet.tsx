import { useState } from 'react'
import { X } from 'lucide-react'
import type { Product } from '@oms/shared/types/product'
import { IconButton } from '@oms/ui/atoms/IconButton'
import { SearchBar } from '@oms/ui/molecules/SearchBar'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { Modal } from '@oms/ui/organisms/Modal'
import { ProductPickRow } from '@/components/molecules/ProductPickRow'
import { ADD_ORDER_ITEM_TEXT } from '@/lib/orderMessages'

export interface AddOrderItemSheetProps {
  open: boolean
  /** Захиалах боломжтой бараанууд */
  products: Product[]
  onAdd: (productId: string) => void
  onClose: () => void
}

const TITLE_ID = 'add-order-item-sheet-title'

/** Захиалгад бараа нэмэх bottom sheet. */
export function AddOrderItemSheet({ open, onClose, ...rest }: AddOrderItemSheetProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy={TITLE_ID} placement="bottom">
      {/* Modal хаагдахад unmount болж хайлт цэвэрлэгдэнэ */}
      <ProductPicker onClose={onClose} {...rest} />
    </Modal>
  )
}

function ProductPicker({ products, onAdd, onClose }: Omit<AddOrderItemSheetProps, 'open'>) {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const visible = products.filter((p) => p.name.toLowerCase().includes(query))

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
              addLabel={ADD_ORDER_ITEM_TEXT.addLabel}
              onAdd={() => onAdd(product.id)}
              className="shrink-0"
            />
          ))}
        </div>
      )}
    </div>
  )
}
