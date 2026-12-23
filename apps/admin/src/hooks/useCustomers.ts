import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Customer } from '@oms/shared/types/customer'
import { orderKeys } from '@/hooks/useOrders'
import { paymentKeys } from '@/hooks/usePayments'
import { shipmentKeys } from '@/hooks/useShipments'
import { isCustomerComplete } from '@/lib/customers'
import { createCustomer, getCustomer, getCustomers, updateCustomer } from '@/services/customerService'
import type { CustomerInput } from '@/types/customer'

export const customerKeys = {
  all: ['customers'] as const,
  list: () => [...customerKeys.all, 'list'] as const,
  detail: (id: string) => [...customerKeys.all, 'detail', id] as const,
  requests: () => [...customerKeys.all, 'requests'] as const,
}

/** Бүх харилцагч (мэдээлэл дутууг оруулаад). */
export function useCustomers() {
  return useQuery({ queryKey: customerKeys.list(), queryFn: getCustomers })
}

const selectComplete = (customers: Customer[]) => customers.filter(isCustomerComplete)

/** Захиалга, тайланд сонгох боломжтой (зах, лангуу, нэр нь бүрэн) харилцагчид. */
export function useSelectableCustomers() {
  return useQuery({ queryKey: customerKeys.list(), queryFn: getCustomers, select: selectComplete })
}

/** gcTime 0: формын анхны утга хуучирсан cache-ээс үүсэхээс сэргийлнэ. */
export function useCustomer(id: string) {
  return useQuery({ queryKey: customerKeys.detail(id), queryFn: () => getCustomer(id), gcTime: 0 })
}

/** Ачилтын захын жагсаалт харилцагчдаас үүсдэг тул хамт дахин ачаална. */
export function useCreateCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CustomerInput) => createCustomer(input),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: customerKeys.all }),
        queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
      ]),
  })
}

interface UpdateCustomerVars {
  id: string
  input: CustomerInput
}

/** Харилцагчийн мэдээлэл агуулсан бүх cache-ийг дахин ачаална. */
export function useUpdateCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateCustomerVars) => updateCustomer(id, input),
    onSuccess: () =>
      Promise.all(
        [customerKeys.all, orderKeys.all, paymentKeys.all, shipmentKeys.all].map((queryKey) =>
          queryClient.invalidateQueries({ queryKey }),
        ),
      ),
  })
}
