import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OrderStatusBadge } from '@/components/molecules/OrderStatusBadge'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { AddOrderItemSheet } from '@/components/organisms/AddOrderItemSheet'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { OrderCustomerSection } from '@/components/organisms/OrderCustomerSection'
import { OrderDetailsSection } from '@/components/organisms/OrderDetailsSection'
import { OrderItemsSection } from '@/components/organisms/OrderItemsSection'
import { OrderSummaryBar } from '@/components/organisms/OrderSummaryBar'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useCustomers } from '@/hooks/useCustomers'
import { useOrderDraft } from '@/hooks/useOrderDraft'
import { useCreateOrder, useNextOrderCode } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { useToast } from '@/hooks/useToast'
import { CREATE_ORDER_TEXT } from '@/lib/orderMessages'
import { calcOrderTotal, countOrderBoxes } from '@/lib/orders'
import type { OrderLine } from '@/types/order'

const LIST_PATH = '/orders'

export default function OrderCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const customersQuery = useCustomers()
  const productsQuery = useProducts()
  const { data: orderCode } = useNextOrderCode()
  const createOrder = useCreateOrder()
  const draft = useOrderDraft()
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  const customers = customersQuery.data ?? []
  const products = productsQuery.data ?? []
  const customer = customers.find((c) => c.id === draft.customerId) ?? customers[0]
  const isPending = customersQuery.isPending || productsQuery.isPending
  const isReady = !isPending && productsQuery.data !== undefined && customer !== undefined

  const lines = draft.items.flatMap(({ productId, quantity }): OrderLine[] => {
    const product = products.find((p) => p.id === productId)
    return product ? [{ product, quantity }] : []
  })

  const submit = () => {
    if (!customer || lines.length === 0) return
    createOrder.mutate(
      {
        customerId: customer.id,
        status: draft.status,
        note: draft.note.trim() || undefined,
        items: lines.map(({ product, quantity }) => ({ productId: product.id, quantity })),
      },
      {
        onSuccess: () => {
          toast.success(CREATE_ORDER_TEXT.success)
          navigate(LIST_PATH)
        },
      },
    )
  }

  return (
    <MainLayout
      header={
        <PageHeader
          title={CREATE_ORDER_TEXT.title}
          subtitle={CREATE_ORDER_TEXT.subtitle}
          backTo={LIST_PATH}
          backLabel={CREATE_ORDER_TEXT.backLabel}
          action={<OrderStatusBadge status={draft.status} appearance="soft" />}
        />
      }
      bottomNav={
        isReady ? (
          <OrderSummaryBar
            typeCount={lines.length}
            boxCount={countOrderBoxes(lines)}
            total={calcOrderTotal(lines.map(({ product, quantity }) => ({ boxPrice: product.boxPrice, quantity })))}
            submitLabel={createOrder.isPending ? CREATE_ORDER_TEXT.submittingLabel : CREATE_ORDER_TEXT.submitLabel}
            onSubmit={submit}
            disabled={lines.length === 0 || createOrder.isPending}
          />
        ) : null
      }
    >
      {isPending ? (
        <StatusMessage>{CREATE_ORDER_TEXT.loading}</StatusMessage>
      ) : !isReady ? (
        <StatusMessage tone="error">{CREATE_ORDER_TEXT.loadError}</StatusMessage>
      ) : (
        <div className="flex flex-col gap-4">
          <OrderCustomerSection
            customers={customers}
            selected={customer}
            onSelect={draft.setCustomerId}
            orderCode={orderCode}
          />
          <OrderDetailsSection
            status={draft.status}
            onStatusChange={draft.setStatus}
            note={draft.note}
            onNoteChange={draft.setNote}
          />
          <OrderItemsSection
            lines={lines}
            onQuantityChange={draft.setQuantity}
            onRemove={draft.removeItem}
            onAdd={() => setIsPickerOpen(true)}
          />
        </div>
      )}

      <AddOrderItemSheet
        open={isPickerOpen}
        products={products.filter((p) => p.inStock)}
        onAdd={(productId) => {
          draft.addItem(productId)
          setIsPickerOpen(false)
        }}
        onClose={() => setIsPickerOpen(false)}
      />

      <AlertDialog
        open={createOrder.isError}
        title={CREATE_ORDER_TEXT.errorTitle}
        description={CREATE_ORDER_TEXT.error}
        dismissLabel={CREATE_ORDER_TEXT.errorDismiss}
        onClose={createOrder.reset}
      />
    </MainLayout>
  )
}
