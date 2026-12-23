import type { PaymentStatus } from '@oms/shared/types/payment'

export type PaymentStatusFilter = 'all' | PaymentStatus

export interface PaymentFilterState {
  search: string
  /** `all` эсвэл захын нэр */
  market: string
  status: PaymentStatusFilter
}

/** Жагсаалт руу буцахдаа дамжуулах router state */
export interface PaymentsLocationState {
  /** Scroll хийж очоод тодруулах хүсэлтийн id */
  highlightId: string
}
