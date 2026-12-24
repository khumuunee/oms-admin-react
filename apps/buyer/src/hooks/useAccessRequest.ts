import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { CustomerInput } from '@oms/shared/types/customer'
import { getAccessRequest, getMarkets, submitAccessRequest, submitRegistration } from '@/services/accessRequestService'
import type { AccessRequestInput } from '@/types/auth'

const POLL_MS = 15_000

const accessRequestKey = (phone: string) => ['access-request', phone] as const

export function useMarkets() {
  return useQuery({ queryKey: ['markets'], queryFn: getMarkets })
}

/** Хянагдаж байх хооронд админы шийдвэрийг тогтмол шалгана. */
export function useAccessRequest(phone: string) {
  return useQuery({
    queryKey: accessRequestKey(phone),
    queryFn: () => getAccessRequest(phone),
    refetchInterval: ({ state }) => (state.data?.status === 'new' ? POLL_MS : false),
    enabled: phone !== '',
  })
}

export function useSubmitAccessRequest() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: AccessRequestInput) => submitAccessRequest(input),
    onSuccess: (request, { phone }) => queryClient.setQueryData(accessRequestKey(phone), request),
  })
}

export function useSubmitRegistration() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CustomerInput) => submitRegistration(input),
    onSuccess: (request, { phone }) => queryClient.setQueryData(accessRequestKey(phone), request),
  })
}
