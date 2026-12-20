import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createShipment,
  getShipment,
  getShipmentMarkets,
  getShipments,
  getShippableOrders,
  updateShipment,
} from '@/services/shipmentService'
import type { ShipmentInput, ShipmentUpdateInput } from '@/types/shipment'

export const shipmentKeys = {
  all: ['shipments'] as const,
  list: () => [...shipmentKeys.all, 'list'] as const,
  detail: (id: string) => [...shipmentKeys.all, 'detail', id] as const,
  markets: () => [...shipmentKeys.all, 'markets'] as const,
  shippableOrders: (market: string, shipmentId = '') =>
    [...shipmentKeys.all, 'shippable-orders', market, shipmentId] as const,
}

export function useShipments() {
  return useQuery({ queryKey: shipmentKeys.list(), queryFn: getShipments })
}

/** gcTime 0: формын анхны утга хуучирсан cache-ээс үүсэхээс сэргийлнэ. */
export function useShipment(id: string) {
  return useQuery({ queryKey: shipmentKeys.detail(id), queryFn: () => getShipment(id), gcTime: 0 })
}

export function useShipmentMarkets() {
  return useQuery({ queryKey: shipmentKeys.markets(), queryFn: getShipmentMarkets })
}

/** Сонгосон захад ачилтанд ороогүй захиалгууд; `shipmentId` өгвөл тухайн ачилтынх ч багтана. */
export function useShippableOrders(market: string, shipmentId?: string) {
  return useQuery({
    queryKey: shipmentKeys.shippableOrders(market, shipmentId),
    queryFn: () => getShippableOrders(market, shipmentId),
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

interface UpdateShipmentVars {
  id: string
  input: ShipmentUpdateInput
}

export function useUpdateShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: UpdateShipmentVars) => updateShipment(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
  })
}
