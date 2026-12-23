import type { Order, OrderStatus } from '@oms/shared/types/order'
import {
  mockCreateOrder,
  mockFetchNextOrderCode,
  mockFetchOrder,
  mockFetchOrders,
  mockUpdateOrder,
  mockUpdateOrderStatus,
} from '@/services/mock/orders.mock'
import type { HandoverPayment, OrderInput } from '@/types/order'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.

export function getOrders(): Promise<Order[]> {
  return mockFetchOrders() // → GET /orders
}

export function getOrder(id: string): Promise<Order> {
  return mockFetchOrder(id) // → GET /orders/:id
}

export function getNextOrderCode(): Promise<string> {
  return mockFetchNextOrderCode() // → GET /orders/next-code
}

export function updateOrderStatus(id: string, status: OrderStatus, payment?: HandoverPayment): Promise<Order> {
  return mockUpdateOrderStatus(id, status, payment) // → PATCH /orders/:id { status, paymentStatus? }
}

export function updateOrder(id: string, input: OrderInput): Promise<Order> {
  return mockUpdateOrder(id, input) // → PUT /orders/:id
}

export function createOrder(input: OrderInput): Promise<Order> {
  return mockCreateOrder(input) // → POST /orders
}
