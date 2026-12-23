import { useMemo, useState } from 'react'
import { formatMonthDay } from '@oms/shared/lib/format'
import type { Order } from '@oms/shared/types/order'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { OrderReportFilters } from '@/components/organisms/OrderReportFilters'
import { OrderReportSummary } from '@/components/organisms/OrderReportSummary'
import { OrderSlipDialog } from '@/components/organisms/OrderSlipDialog'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useSelectableCustomers } from '@/hooks/useCustomers'
import { useOrderReport } from '@/hooks/useOrderReport'
import { useOrders } from '@/hooks/useOrders'
import { useProducts } from '@/hooks/useProducts'
import { toCustomerOptions, toProductOptions } from '@/lib/orderReport'
import { ORDER_REPORT_TEXT as T } from '@/lib/reportMessages'
import { toMarketOptions } from '@/lib/shipments'

const LIST_PATH = '/orders'

export default function OrderReportPage() {
  const ordersQuery = useOrders()
  const customersQuery = useSelectableCustomers()
  const productsQuery = useProducts()
  const { data: orders = [] } = ordersQuery
  const { data: customers = [] } = customersQuery
  const { data: products = [] } = productsQuery
  const queries = [ordersQuery, customersQuery, productsQuery]

  const { filters, applied, dateError, filtered, updateFilter, search, reset } = useOrderReport(orders)

  // Падааныг нь хэвлэх гэж буй захиалга
  const [slipOrder, setSlipOrder] = useState<Order | null>(null)

  const marketOptions = useMemo(() => toMarketOptions(customers), [customers])
  const customerOptions = useMemo(() => toCustomerOptions(customers, filters.market), [customers, filters.market])
  const productOptions = useMemo(() => toProductOptions(products), [products])

  return (
    <MainLayout
      header={
        <PageHeader
          title={T.title}
          badge={`${formatMonthDay(applied.dateFrom)}–${formatMonthDay(applied.dateTo)}`}
          backTo={LIST_PATH}
          backLabel={T.backLabel}
        />
      }
      bottomNav={null}
    >
      {queries.some((q) => q.isError) ? (
        <StatusMessage tone="error">{T.loadError}</StatusMessage>
      ) : queries.some((q) => q.isPending) ? (
        <StatusMessage>{T.loading}</StatusMessage>
      ) : (
        <>
          <OrderReportFilters
            filters={filters}
            onChange={updateFilter}
            onSearch={search}
            onReset={reset}
            marketOptions={marketOptions}
            customerOptions={customerOptions}
            productOptions={productOptions}
            dateError={dateError}
          />
          <OrderReportSummary
            orders={filtered}
            products={products}
            // Бараагаар шүүсэн захиалга дутуу мөртэй тул падаанд бүтэн захиалгыг авна
            onPrint={({ id }) => setSlipOrder(orders.find((o) => o.id === id) ?? null)}
          />
        </>
      )}

      <OrderSlipDialog order={slipOrder} onClose={() => setSlipOrder(null)} />
    </MainLayout>
  )
}
