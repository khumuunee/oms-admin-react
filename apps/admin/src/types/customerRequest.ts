import type { CustomerRequestStatus, CustomerRequestType } from '@oms/shared/types/customerRequest'

export type CustomerRequestTypeFilter = 'all' | CustomerRequestType
export type CustomerRequestStatusFilter = 'all' | CustomerRequestStatus

export interface CustomerRequestFilterState {
  search: string
  type: CustomerRequestTypeFilter
  status: CustomerRequestStatusFilter
}
