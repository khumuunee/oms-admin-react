import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { CreateOrderSheet } from '@/components/organisms/CreateOrderSheet'
import { OrderFilters } from '@/components/organisms/OrderFilters'
import { OrderList } from '@/components/organisms/OrderList'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useCustomers } from '@/hooks/useCustomers'
import { useOrderFilters } from '@/hooks/useOrderFilters'
import { useCreateOrder, useOrders, useUpdateOrderStatus } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { useToast } from '@/hooks/useToast'
import { ORDER_PAGE_TEXT } from '@/lib/orderMessages'
import { ORDER_STATUS_OPTIONS } from '@/lib/orders'
import type { OrderInput, OrderStatus } from '@/types/order'

const orderDetailPath = (id: string) => `/orders/${id}`

export default function OrdersPage() {
  const { data: orders = [], isPending, isError } = useOrders()
  const customersQuery = useCustomers()
  const productsQuery = useProducts()
  const updateStatus = useUpdateOrderStatus()
  const createOrder = useCreateOrder()
  const { filters, updateFilter, filtered } = useOrderFilters(orders)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const toast = useToast()

  const changeStatus = (id: string, status: OrderStatus) => {
    updateStatus.mutateAsync({ id, status }).catch(() => toast.error(ORDER_PAGE_TEXT.statusError))
  }

  const closeCreate = () => {
    if (createOrder.isPending) return // илгээж байхад хаавал үр дүн нь мэдэгдэхгүй үлдэнэ
    setIsCreateOpen(false)
    createOrder.reset()
  }

  const submitCreate = (input: OrderInput) =>
    createOrder.mutate(input, {
      onSuccess: () => {
        toast.success(ORDER_PAGE_TEXT.createSuccess)
        setIsCreateOpen(false)
      },
    })

  return (
    <MainLayout
      header={
        <PageHeader
          title={ORDER_PAGE_TEXT.title}
          badge={`${filtered.length} ${ORDER_PAGE_TEXT.countSuffix}`}
          action={
            <Button onClick={() => setIsCreateOpen(true)}>
              <Plus size={16} aria-hidden="true" />
              {ORDER_PAGE_TEXT.createLabel}
            </Button>
          }
        />
      }
    >
      <OrderFilters filters={filters} onChange={updateFilter} statusOptions={ORDER_STATUS_OPTIONS} />

      {isPending ? (
        <StatusMessage>{ORDER_PAGE_TEXT.loading}</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">{ORDER_PAGE_TEXT.loadError}</StatusMessage>
      ) : (
        <OrderList
          orders={filtered}
          getDetailPath={(o) => orderDetailPath(o.id)}
          onStatusChange={changeStatus}
          updatingId={updateStatus.isPending ? updateStatus.variables.id : undefined}
        />
      )}

      <CreateOrderSheet
        open={isCreateOpen}
        customers={customersQuery.data ?? []}
        products={(productsQuery.data ?? []).filter((p) => p.inStock)}
        onSubmit={submitCreate}
        onClose={closeCreate}
        isLoading={customersQuery.isPending || productsQuery.isPending}
        isLoadError={customersQuery.isError || productsQuery.isError}
        isSubmitting={createOrder.isPending}
        isSubmitError={createOrder.isError}
      />
    </MainLayout>
  )
}
