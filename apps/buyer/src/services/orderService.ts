import type { MyOrder, OrderInput } from '@/types/order'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино (Authorization: Bearer <token>).
// Сервер харилцагчийг token-оос тогтоож, зөвхөн өөрийнх нь захиалгыг буцаана.
import { mockCreateOrder, mockFetchOrder, mockFetchOrders, mockUpdateOrder } from '@/services/mock/orders.mock'

export function getMyOrders(token: string): Promise<MyOrder[]> {
  return mockFetchOrders(token) // → GET /me/orders
}

export function getMyOrder(token: string, id: string): Promise<MyOrder> {
  return mockFetchOrder(token, id) // → GET /me/orders/:id
}

export function createOrder(token: string, input: OrderInput): Promise<MyOrder> {
  return mockCreateOrder(token, input) // → POST /me/orders
}

/** Сервер захиалга өөрийнх нь эсэх, засаж болох төлөвтэй эсэхийг шалгана. */
export function updateOrder(token: string, id: string, input: OrderInput): Promise<MyOrder> {
  return mockUpdateOrder(token, id, input) // → PUT /me/orders/:id
}
