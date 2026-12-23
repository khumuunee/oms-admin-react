import type { ReactNode } from 'react'

/** `fixed`: дэлгэцийн доод талд (хуудас). `sticky`: гүйлгэх хүрээнийхээ доод талд (sheet / dialog дотор). */
export type StickyActionBarPosition = 'fixed' | 'sticky'

const positionClasses: Record<StickyActionBarPosition, string> = {
  fixed: 'fixed inset-x-0 bottom-0',
  sticky: 'sticky bottom-0',
}

export interface StickyActionBarProps {
  children: ReactNode
  position?: StickyActionBarPosition
  className?: string
}

/** Дэлгэцийн доод талд тогтмол байх үйлдлийн мөр (ж: "Хадгалах"). `MainLayout`-ийн `bottomNav` слотод тавина. */
export function StickyActionBar({ children, position = 'fixed', className = '' }: StickyActionBarProps) {
  return (
    <div className={`${positionClasses[position]} z-30 border-t border-slate-200 bg-white px-4 py-3 ${className}`}>
      <div className="mx-auto w-full max-w-lg">{children}</div>
    </div>
  )
}
