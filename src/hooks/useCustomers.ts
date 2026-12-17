import { useQuery } from '@tanstack/react-query'
import { getCustomers } from '@/services/customerService'

export const customerKeys = {
  all: ['customers'] as const,
  list: () => [...customerKeys.all, 'list'] as const,
}

export function useCustomers() {
  return useQuery({ queryKey: customerKeys.list(), queryFn: getCustomers })
}
