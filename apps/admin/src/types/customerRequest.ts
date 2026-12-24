import type { CustomerRequestStatus, CustomerRequestType } from '@oms/shared/types/customerRequest'

export type CustomerRequestTypeFilter = 'all' | CustomerRequestType
export type CustomerRequestStatusFilter = 'all' | CustomerRequestStatus

/** Админы баталгаа; кодыг сервер шалгана. */
export interface RequestApproval {
  /** Бүртгэлтэй дугаараар нь ярьж баталгаажуулсан */
  phoneConfirmed: boolean
  /** Харилцагчийн утсаар хэлсэн код (`requiresCode` үед) */
  code?: string
}

export interface CustomerRequestFilterState {
  search: string
  type: CustomerRequestTypeFilter
  status: CustomerRequestStatusFilter
}
