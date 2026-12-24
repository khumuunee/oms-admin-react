import { ReceiptText, Wallet } from 'lucide-react'
import type { NavItem } from '@oms/ui/types/navigation'

export const loginPath = '/login'
export const registerPath = '/register'
export const accessRequestPath = '/access-request'
export const orderListPath = '/orders'
export const orderCreatePath = '/orders/new'
export const orderDetailPath = (id: string) => `/orders/${id}`

export const paymentListPath = '/payments'
export const paymentRequestsPath = '/payments?tab=requests'
export const paymentCreatePath = '/payments/new'
export const paymentDetailPath = (id: string) => `/payments/${id}`

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Захиалга', to: orderListPath, icon: ReceiptText },
  { label: 'Тооцоо', to: paymentListPath, icon: Wallet },
]
