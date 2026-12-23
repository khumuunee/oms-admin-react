import { Package, ReceiptText, Truck, Users, Wallet } from 'lucide-react'
import type { NavItem } from '@oms/ui/types/navigation'

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Захиалга', to: '/orders', icon: ReceiptText },
  { label: 'Бараа', to: '/products', icon: Package },
  { label: 'Ачилт', to: '/shipments', icon: Truck },
  { label: 'Тооцоо', to: '/payments', icon: Wallet },
  { label: 'Харилцагч', to: '/customers', icon: Users },
]
