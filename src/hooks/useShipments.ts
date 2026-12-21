import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { orderKeys } from '@/hooks/useOrders'
import {
  createShipment,
  getShipment,
  getShipmentMarkets,
  getShipmentOrders,
  getShipments,
  getShippableOrders,
  handOverShipmentOrder,
  updateShipment,
} from '@/services/shipmentService'
import type { HandoverPayment } from '@/types/order'
import type { ShipmentInput, ShipmentUpdateInput } from '@/types/shipment'

export const shipmentKeys = {
  all: ['shipments'] as const,
  list: () => [...shipmentKeys.all, 'list'] as const,
  detail: (id: string) => [...shipmentKeys.all, 'detail', id] as const,
  orders: (id: string) => [...shipmentKeys.all, 'orders', id] as const,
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

/** Ачилтад орсон захиалгууд (хүргэлтийн дэлгэц). */
export function useShipmentOrders(id: string) {
  return useQuery({ queryKey: shipmentKeys.orders(id), queryFn: () => getShipmentOrders(id) })
}

interface HandOverOrderVars {
  shipmentId: string
  orderId: string
  /** «Шууд төлөх» захиалгад заавал */
  payment?: HandoverPayment
}

/** Амжилттай бол ачилт болон захиалгын cache-ийг дахин ачаална. */
export function useHandOverShipmentOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ shipmentId, orderId, payment }: HandOverOrderVars) =>
      handOverShipmentOrder(shipmentId, orderId, payment),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
        queryClient.invalidateQueries({ queryKey: orderKeys.all }),
      ]),
  })
}
