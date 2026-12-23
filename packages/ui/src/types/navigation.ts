import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  /** Icon дээрх тоолуур (ж: сагсан дахь бараа). 0 эсвэл өгөөгүй бол харагдахгүй. */
  badge?: number
}
