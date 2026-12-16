import type { ReactNode } from 'react'

export interface StickyActionBarProps {
  children: ReactNode
  className?: string
}

/** Дэлгэцийн доод талд тогтмол байх үйлдлийн мөр (ж: "Хадгалах"). `MainLayout`-ийн `bottomNav` слотод тавина. */
export function StickyActionBar({ children, className = '' }: StickyActionBarProps) {
  return (
    <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white px-4 py-3 ${className}`}>
      <div className="mx-auto w-full max-w-lg">{children}</div>
    </div>
  )
}
