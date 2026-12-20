import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createShipment, getShipmentMarkets, getShipments, getShippableOrders } from '@/services/shipmentService'
import type { ShipmentInput } from '@/types/shipment'

export const shipmentKeys = {
  all: ['shipments'] as const,
  list: () => [...shipmentKeys.all, 'list'] as const,
  markets: () => [...shipmentKeys.all, 'markets'] as const,
  shippableOrders: (market: string) => [...shipmentKeys.all, 'shippable-orders', market] as const,
}

export function useShipments() {
  return useQuery({ queryKey: shipmentKeys.list(), queryFn: getShipments })
}

export function useShipmentMarkets() {
  return useQuery({ queryKey: shipmentKeys.markets(), queryFn: getShipmentMarkets })
}

/** Сонгосон захад ачилтанд ороогүй байгаа захиалгууд. */
export function useShippableOrders(market: string) {
  return useQuery({
    queryKey: shipmentKeys.shippableOrders(market),
    queryFn: () => getShippableOrders(market),
    enabled: market !== '',
  })
}

/** Захиалга засагдсаны дараа ачих захиалга, ачилтын жагсаалтыг дахин ачаална. */
export function useRefreshShipments() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all })
}

/** Амжилттай бол ачилтын жагсаалт болон ачих захиалгуудыг дахин ачаална. */
export function useCreateShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ShipmentInput) => createShipment(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
  })
}
