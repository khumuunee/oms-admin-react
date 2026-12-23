import { CircleHelp, FileText, KeyRound, ShieldCheck, UserRound } from 'lucide-react'
import type { NavItem } from '@oms/ui/types/navigation'

export const USER_MENU_ITEMS: NavItem[] = [
  { label: 'Миний мэдээлэл', to: '/profile', icon: UserRound },
  { label: 'PIN солих', to: '/profile/pin', icon: KeyRound },
  { label: 'Нууцлалын бодлого', to: '/privacy', icon: ShieldCheck },
  { label: 'Үйлчилгээний нөхцөл', to: '/terms', icon: FileText },
  { label: 'Тусламж', to: '/help', icon: CircleHelp },
]
