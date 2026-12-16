import { ChartColumn, Package, ReceiptText, Truck, Users } from 'lucide-react'
import type { NavItem } from '@/types/navigation'

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Захиалга', to: '/orders', icon: ReceiptText },
  { label: 'Бараа', to: '/products', icon: Package },
  { label: 'Ачилт', to: '/shipments', icon: Truck },
  { label: 'Тайлан', to: '/reports', icon: ChartColumn },
  { label: 'Харилцагч', to: '/customers', icon: Users },
]
