import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toOrderLines } from '@oms/shared/lib/orders'
import type { OrdersLocationState } from '@oms/shared/types/order'
import { useToast } from '@oms/ui/hooks/useToast'
import { buttonClasses } from '@oms/ui/lib/styles'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { CartBlockedNotice } from '@/components/organisms/CartBlockedNotice'
import { CartDetailsSection } from '@/components/organisms/CartDetailsSection'
import { CartItemCard } from '@/components/organisms/CartItemCard'
import { CartSummaryBar } from '@/components/organisms/CartSummaryBar'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useCart } from '@/hooks/useCart'
import { useCreateOrder } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { CART_TEXT, EMPTY_CART } from '@/lib/cartMessages'
import { orderListPath, productListPath } from '@/lib/navigation'
import type { BuyerPaymentChoice } from '@/types/order'

export default function CartPage() {
  const { items, setQuantity, removeItems } = useCart()
  const { data: products, isError } = useProducts()
  const createOrder = useCreateOrder()
  const [payment, setPayment] = useState<BuyerPaymentChoice>('direct')
  const [note, setNote] = useState('')
  const toast = useToast()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <MainLayout header={<PageHeader title={CART_TEXT.title} />}>
        <EmptyState
          icon={ShoppingCart}
          variant="prominent"
          title={EMPTY_CART.title}
          description={EMPTY_CART.description}
          action={
            <Link to={productListPath} className={`${buttonClasses()} w-full`}>
              {EMPTY_CART.actionLabel}
            </Link>
          }
        />
      </MainLayout>
    )
  }

  if (!products) {
    return (
      <MainLayout header={<PageHeader title={CART_TEXT.title} />}>
        <StatusMessage tone={isError ? 'error' : 'muted'}>{isError ? CART_TEXT.loadError : CART_TEXT.loading}</StatusMessage>
      </MainLayout>
    )
  }

  const lines = toOrderLines(items, products)
  // Дууссан, эсвэл каталогоос хасагдсан (мөр нь ч харагдахгүй) бараанууд
  const blockedIds = items
    .map((i) => i.productId)
    .filter((id) => !products.some((p) => p.id === id && p.inStock))

  const submit = () =>
    createOrder.mutate(
      { paymentStatus: payment, note: note.trim() || undefined, items },
      {
        onSuccess: ({ id }) => {
          toast.success(CART_TEXT.success)
          navigate(orderListPath, { state: { highlightId: id } satisfies OrdersLocationState })
        },
      },
    )

  return (
    <MainLayout
      header={<PageHeader title={CART_TEXT.title} backTo={productListPath} />}
      bottomNav={
        <CartSummaryBar
          lines={lines.filter((l) => !blockedIds.includes(l.productId))}
          onSubmit={submit}
          isSubmitting={createOrder.isPending}
          disabled={blockedIds.length > 0}
        />
      }
    >
      {blockedIds.length > 0 && <CartBlockedNotice onRemove={() => removeItems(blockedIds)} />}

      {/* Илгээж байх үед сагсыг өөрчлөхгүй: амжилттай болоход бүхэлдээ хоосорно. */}
      <fieldset disabled={createOrder.isPending} className="flex min-w-0 flex-col gap-3">
        <section aria-label={CART_TEXT.listLabel} className="flex flex-col gap-3">
          {lines.map((line) => (
            <CartItemCard
              key={line.productId}
              line={line}
              outOfStock={blockedIds.includes(line.productId)}
              onQuantityChange={(quantity) => setQuantity(line.productId, quantity)}
              onRemove={() => removeItems([line.productId])}
            />
          ))}
        </section>
        <CartDetailsSection payment={payment} onPaymentChange={setPayment} note={note} onNoteChange={setNote} />
      </fieldset>

      <AlertDialog
        open={createOrder.isError}
        title={CART_TEXT.errorTitle}
        description={CART_TEXT.error}
        dismissLabel={CART_TEXT.errorDismiss}
        onClose={createOrder.reset}
      />
    </MainLayout>
  )
}
