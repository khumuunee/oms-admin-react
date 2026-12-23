import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { customerKeys } from '@/hooks/useCustomers'
import {
  approveCustomerRequest,
  getCustomerRequests,
  returnCustomerRequest,
} from '@/services/customerRequestService'

export function useCustomerRequests() {
  return useQuery({ queryKey: customerKeys.requests(), queryFn: getCustomerRequests })
}

/** Бүртгүүлэх хүсэлт шинэ харилцагч үүсгэдэг тул харилцагчийн жагсаалтыг ч дахин ачаална. */
export function useApproveCustomerRequest() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => approveCustomerRequest(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: customerKeys.all }),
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
  })
}
