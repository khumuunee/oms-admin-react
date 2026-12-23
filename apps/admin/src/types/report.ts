import type { OrderStatusFilter } from '@oms/shared/types/order'

/** Захиалгын тайлангийн шүүлтүүр. Огноонууд `YYYY-MM-DD`, хоёр захын өдөр орно. */
export interface OrderReportFilterState {
  dateFrom: string
  dateTo: string
  /** `ALL_MARKETS` эсвэл захын нэр */
  market: string
  status: OrderStatusFilter
  /** `ALL_CUSTOMERS` эсвэл харилцагчийн id */
  customerId: string
  /** `ALL_PRODUCTS` эсвэл барааны id */
  productId: string
}
