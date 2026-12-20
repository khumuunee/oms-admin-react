import { useQuery } from '@tanstack/react-query'
import { getShipments } from '@/services/shipmentService'

export const shipmentKeys = {
  all: ['shipments'] as const,
  list: () => [...shipmentKeys.all, 'list'] as const,
}

export function useShipments() {
  return useQuery({ queryKey: shipmentKeys.list(), queryFn: getShipments })
}
