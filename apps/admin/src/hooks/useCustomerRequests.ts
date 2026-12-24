import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { customerKeys } from '@/hooks/useCustomers'
import { shipmentKeys } from '@/hooks/useShipments'
import { CustomerRequestError } from '@/lib/customerRequestError'
import {
  approveCustomerRequest,
  getCustomerRequests,
  returnCustomerRequest,
} from '@/services/customerRequestService'
import type { RequestApproval } from '@/types/customerRequest'

export function useCustomerRequests() {
  return useQuery({ queryKey: customerKeys.requests(), queryFn: getCustomerRequests })
}

interface ApproveRequestVars {
  id: string
  approval: RequestApproval
}

/** Хүсэлт өөр газар шийдвэрлэгдсэн, дууссан бол жагсаалтыг шинэчилнэ. */
function refreshIfStale(queryClient: QueryClient, error: Error) {
  if (error instanceof CustomerRequestError && error.code !== 'wrong-code') {
    return queryClient.invalidateQueries({ queryKey: customerKeys.requests() })
  }
}

/** Бүртгүүлэх хүсэлт шинэ харилцагч (заримдаа шинэ зах) үүсгэдэг тул тэдгээрийн жагсаалтыг ч дахин ачаална. */
export function useApproveCustomerRequest() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, approval }: ApproveRequestVars) => approveCustomerRequest(id, approval),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: customerKeys.all }),
        queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
      ]),
    onError: (error) => refreshIfStale(queryClient, error),
  })
}

interface ReturnRequestVars {
  id: string
  reason: string
}

export function useReturnCustomerRequest() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, reason }: ReturnRequestVars) => returnCustomerRequest(id, reason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: customerKeys.requests() }),
    onError: (error) => refreshIfStale(queryClient, error),
  })
}
