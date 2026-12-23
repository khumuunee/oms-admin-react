import { CircleAlert, CircleCheck, Info, X, type LucideIcon } from 'lucide-react'
import type { ToastTone } from '../types/toast'

export interface ToastItemProps {
  tone: ToastTone
  message: string
  onDismiss: () => void
  dismissLabel?: string
  className?: string
}

const toneStyles: Record<ToastTone, { icon: LucideIcon; iconClass: string }> = {
  success: { icon: CircleCheck, iconClass: 'text-green-700' },
  error: { icon: CircleAlert, iconClass: 'text-red-600' },
  info: { icon: Info, iconClass: 'text-blue-600' },
}

export function ToastItem({ tone, message, onDismiss, dismissLabel = 'Хаах', className = '' }: ToastItemProps) {
  const { icon: Icon, iconClass } = toneStyles[tone]

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`pointer-events-auto flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg transition duration-200 ease-out starting:-translate-y-2 starting:opacity-0 ${className}`}
    >
      <Icon size={20} aria-hidden="true" className={`shrink-0 ${iconClass}`} />
      <p className="min-w-0 flex-1 text-sm font-medium text-slate-900">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={dismissLabel}
        className="shrink-0 rounded-lg p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
