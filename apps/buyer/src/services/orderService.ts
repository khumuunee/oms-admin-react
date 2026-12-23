import type { CreateOrderInput, MyOrder } from '@/types/order'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино (Authorization: Bearer <token>).
// Сервер харилцагчийг token-оос тогтоож, зөвхөн өөрийнх нь захиалгыг буцаана.
import { mockCreateOrder, mockFetchOrder, mockFetchOrders } from '@/services/mock/orders.mock'

export function getMyOrders(token: string): Promise<MyOrder[]> {
  return mockFetchOrders(token) // → GET /me/orders
}

export function getMyOrder(token: string, id: string): Promise<MyOrder> {
  return mockFetchOrder(token, id) // → GET /me/orders/:id
}

export function createOrder(token: string, input: CreateOrderInput): Promise<MyOrder> {
  return mockCreateOrder(token, input) // → POST /me/orders
}
