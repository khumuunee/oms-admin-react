import type { LucideIcon } from 'lucide-react'

export interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
}

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-6 text-center">
      <Icon size={28} aria-hidden="true" className="text-slate-500" />
      <p className="text-[15px] leading-5 font-semibold text-slate-900">{title}</p>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
  )
}
