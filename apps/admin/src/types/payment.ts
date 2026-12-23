import type { Customer } from '@/types/customer'

/**
 * - `new`      — харилцагч илгээсэн, шийдвэрлээгүй
 * - `paid`     — админ баталсан
 * - `returned` — админ шалтгаантай буцаасан
 */
export type PaymentStatus = 'new' | 'paid' | 'returned'

/** Хүсэлт илгээх үеийн захиалгын хуулбар (захиалга дараа нь засагдсан ч өөрчлөгдөхгүй) */
export interface PaymentOrder {
  orderId: string
  code: string
  /** ISO 8601 */
  createdAt: string
  boxCount: number
  productTypeCount: number
  /** Захиалгын дүн (₮) */
  amount: number
}

/** Харилцагчийн зээлийн захиалгуудаа төлсөн тухай хүсэлт */
export interface Payment {
  id: string
  /** Харагдах дугаар, ж: "ТӨ-1024" */
  code: string
  /** Илгээсэн огноо, ISO 8601 */
  createdAt: string
  status: PaymentStatus
  customer: Customer
  orders: PaymentOrder[]
  /** Нийт дүн (₮) */
  totalAmount: number
  /** Зөвхөн `returned` үед */
  returnReason?: string
  /** Баталсан / буцаасан огноо, ISO 8601 */
  resolvedAt?: string
}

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
