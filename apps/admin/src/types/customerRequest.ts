import type { Customer } from '@/types/customer'

/**
 * - `register`    — шинээр бүртгүүлэх (зөвхөн утасны дугаартай)
 * - `pin-reset`   — мартсан PIN кодоо сэргээх
 * - `pin-unblock` — олон удаа буруу оруулж түгжигдсэн PIN-ийг нээлгэх
 */
export type CustomerRequestType = 'register' | 'pin-reset' | 'pin-unblock'

/**
 * - `new`      — харилцагч илгээсэн, шийдвэрлээгүй
 * - `approved` — админ баталсан
 * - `returned` — админ шалтгаантай буцаасан
 */
export type CustomerRequestStatus = 'new' | 'approved' | 'returned'

/** Харилцагчийн апп-аас илгээсэн хүсэлт */
export interface CustomerRequest {
  id: string
  type: CustomerRequestType
  status: CustomerRequestStatus
  /** ж: "+976 9911-4820" */
  phone: string
  /** Бүртгэлтэй харилцагч (`register` хүсэлтэд байхгүй) */
  customer?: Customer
  /** Илгээсэн огноо, ISO 8601 */
  createdAt: string
  /** Баталсан / буцаасан огноо, ISO 8601 */
  resolvedAt?: string
  /** Зөвхөн `returned` үед */
  returnReason?: string
}

export type CustomerRequestTypeFilter = 'all' | CustomerRequestType
export type CustomerRequestStatusFilter = 'all' | CustomerRequestStatus

export interface CustomerRequestFilterState {
  search: string
  type: CustomerRequestTypeFilter
  status: CustomerRequestStatusFilter
}
