import { Package, ReceiptText, ShoppingCart, Wallet } from 'lucide-react'
import type { NavItem } from '@oms/ui/types/navigation'

export const cartPath = '/cart'
export const productListPath = '/products'
export const orderListPath = '/orders'
export const orderDetailPath = (id: string) => `/orders/${id}`

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Бараа', to: productListPath, icon: Package },
  { label: 'Сагс', to: cartPath, icon: ShoppingCart },
  { label: 'Захиалга', to: orderListPath, icon: ReceiptText },
  { label: 'Тооцоо', to: '/payments', icon: Wallet },
]
