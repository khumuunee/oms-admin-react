import { useMemo, useState } from 'react'
import { Banknote, Package, ReceiptText } from 'lucide-react'
import { formatMNT, formatNumber } from '@oms/shared/lib/format'
import type { Order } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { ReportOrderRow } from '@/components/molecules/ReportOrderRow'
import { StatCard } from '@/components/molecules/StatCard'
import { ReportDetailDialog } from '@/components/organisms/ReportDetailDialog'
import { ShipmentProductBreakdown } from '@/components/organisms/ShipmentProductBreakdown'
import { ORDER_REPORT_SUMMARY_TEXT as T } from '@/lib/reportMessages'
import { aggregateShipmentProducts, calcShipmentTotals } from '@/lib/shipments'

export interface OrderReportSummaryProps {
  /** Шүүлтүүрт тохирсон захиалгууд */
  orders: Order[]
  /** Барааны ангиллыг авах каталог */
  products: Product[]
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: (order: Order) => void
  className?: string
}

type Detail = 'orders' | 'products'

/**
 * mobile: борлуулалт бүтэн өргөн, доор нь 2 карт · md+: нэг мөрөнд.
 * Захиалга, барааны картыг дарахад задаргаа нь цонхонд харагдана.
 */
export function OrderReportSummary({ orders, products, onPrint, className = '' }: OrderReportSummaryProps) {
  const [detail, setDetail] = useState<Detail | null>(null)
  const totals = useMemo(() => calcShipmentTotals(orders), [orders])
  const productTotals = useMemo(() => aggregateShipmentProducts(orders, products), [orders, products])

  const orderCount = `${formatNumber(totals.orderCount)} ${T.ordersUnit}`
  const boxes = `${formatNumber(totals.boxCount)} ${T.boxesUnit}`
  const productTypes = `${totals.productTypeCount} ${T.typesUnit}`
  const openDetail = (next: Detail) => (orders.length > 0 ? () => setDetail(next) : undefined)
  const closeDetail = () => setDetail(null)

  return (
    <>
      <section aria-label={T.sectionLabel} aria-live="polite" className={`grid grid-cols-2 gap-3 md:grid-cols-4 ${className}`}>
        <StatCard featured label={T.sales} value={formatMNT(totals.totalAmount)} hint={T.salesHint} icon={Banknote} className="col-span-2" />
        <StatCard
          label={T.orders}
          value={orderCount}
          hint={`${T.boxesPrefix} ${boxes}`}
          icon={ReceiptText}
          onClick={openDetail('orders')}
        />
        <StatCard label={T.products} value={boxes} hint={productTypes} icon={Package} onClick={openDetail('products')} />
      </section>

      <ReportDetailDialog open={detail === 'orders'} title={T.orders} subtitle={`${orderCount} • ${boxes}`} onClose={closeDetail}>
        {orders.map((order) => (
          <ReportOrderRow key={order.id} order={order} onPrint={onPrint} className="shrink-0" />
        ))}
      </ReportDetailDialog>

      <ReportDetailDialog open={detail === 'products'} title={T.products} subtitle={`${boxes} • ${productTypes}`} onClose={closeDetail}>
        <ShipmentProductBreakdown products={productTotals} showStalls={false} />
      </ReportDetailDialog>
    </>
  )
}
