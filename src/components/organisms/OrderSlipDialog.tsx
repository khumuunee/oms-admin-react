import { Printer } from 'lucide-react'
import { createPortal } from 'react-dom'
import { Button } from '@/components/atoms/Button'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { Modal } from '@/components/organisms/Modal'
import { OrderSlip } from '@/components/organisms/OrderSlip'
import { useProducts } from '@/hooks/useProducts'
import { ORDER_SLIP_TEXT as T } from '@/lib/orderSlip'
import type { Order } from '@/types/order'

export interface OrderSlipDialogProps {
  /** `null` бол хаалттай */
  order: Order | null
  onClose: () => void
}

const TITLE_ID = 'order-slip-dialog-title'

/** Зарлагын падааныг урьдчилан харуулж хэвлэх цонх. */
export function OrderSlipDialog({ order, onClose }: OrderSlipDialogProps) {
  const { data: products, isError } = useProducts()

  return (
    <Modal open={order !== null} onClose={onClose} labelledBy={TITLE_ID} className="overflow-hidden md:max-w-3xl">
      {order && (
        <div className="flex max-h-[85dvh] flex-col">
          <header className="shrink-0 border-b border-slate-200 px-4 py-3">
            <h2 id={TITLE_ID} className="font-headline text-lg leading-6 font-bold tracking-tight text-slate-900">
              {T.printLabel}
            </h2>
          </header>

          <div className="min-h-0 flex-1 overflow-auto overscroll-contain p-4">
            {products ? (
              <OrderSlip order={order} products={products} className="min-w-[640px]" />
            ) : (
              <StatusMessage tone={isError ? 'error' : undefined}>{isError ? T.loadError : T.loading}</StatusMessage>
            )}
          </div>

          <footer className="grid shrink-0 grid-cols-2 gap-2 border-t border-slate-200 p-4">
            <Button variant="secondary" onClick={onClose} className="h-11">
              {T.close}
            </Button>
            <Button onClick={() => window.print()} disabled={!products} className="h-11 disabled:opacity-60">
              <Printer size={18} aria-hidden="true" />
              {T.print}
            </Button>
          </footer>

          {/* Хэвлэх хувь: index.css-ийн @media print нь энэ байхад #root-ийг нууна. */}
          {products &&
            createPortal(
              <div data-print-root className="hidden px-0.5 print:block">
                <OrderSlip order={order} products={products} />
              </div>,
              document.body,
            )}
        </div>
      )}
    </Modal>
  )
}
