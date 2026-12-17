import type { Order, OrderInput, OrderStatus } from '@/types/order'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
import { mockCreateOrder, mockFetchOrders, mockUpdateOrderStatus } from '@/services/mock/orders.mock'

export function getOrders(): Promise<Order[]> {
  return mockFetchOrders() // → GET /orders
}

export function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  return mockUpdateOrderStatus(id, status) // → PATCH /orders/:id { status }
}

export function createOrder(input: OrderInput): Promise<Order> {
  return mockCreateOrder(input) // → POST /orders
}
