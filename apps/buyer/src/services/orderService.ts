import type { MyOrder, OrderInput } from '@/types/order'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино (`credentials: 'include'`, `X-CSRF-Token`).
// Сервер харилцагчийг session cookie-оос тогтоож, зөвхөн өөрийнх нь захиалгыг буцаана.
import { mockCreateOrder, mockFetchOrder, mockFetchOrders, mockUpdateOrder } from '@/services/mock/orders.mock'

export function getMyOrders(csrfToken: string): Promise<MyOrder[]> {
  return mockFetchOrders(csrfToken) // → GET /me/orders
}

export function getMyOrder(csrfToken: string, id: string): Promise<MyOrder> {
  return mockFetchOrder(csrfToken, id) // → GET /me/orders/:id
}

export function createOrder(csrfToken: string, input: OrderInput): Promise<MyOrder> {
  return mockCreateOrder(csrfToken, input) // → POST /me/orders
}

/** Сервер захиалга өөрийнх нь эсэх, засаж болох төлөвтэй эсэхийг шалгана. */
export function updateOrder(csrfToken: string, id: string, input: OrderInput): Promise<MyOrder> {
  return mockUpdateOrder(csrfToken, id, input) // → PUT /me/orders/:id
}
