import type { ReactNode } from 'react'
import { Logo } from '@/components/atoms/Logo'

export interface AuthLayoutProps {
  /** Логоны доорх уриа */
  tagline: string
  title: string
  description: ReactNode
  /** Доор нь `NumPad` гарах алхамд: логог жижигсгэж, доод талд нь зай үлдээнэ. */
  compact?: boolean
  children: ReactNode
}

/** Нэвтрэх хуудасны хүрээ: логоны хар хөх дэвсгэр, лого, цагаан карт. */
export function AuthLayout({ tagline, title, description, compact = false, children }: AuthLayoutProps) {
  return (
    <main
      className={`flex min-h-dvh transition-[padding,gap] duration-250 ease-out motion-reduce:transition-none flex-col items-center justify-center bg-[#0e2745] bg-[radial-gradient(circle_at_50%_15%,rgb(37_99_235/0.35),transparent_60%)] px-4 font-sans text-slate-900 antialiased ${
        compact ? 'gap-3 pt-3 pb-74' : 'gap-6 py-8'
      }`}
    >
      <div className="flex flex-col items-center gap-2">
        <Logo className={`transition-[width] duration-250 ease-out motion-reduce:transition-none ${compact ? 'w-16' : 'w-32 sm:w-36'}`} />
        {!compact && <p className="text-center text-xs font-semibold tracking-wide text-blue-100 uppercase">{tagline}</p>}
      </div>
      <div className={`flex w-full max-w-sm flex-col rounded-3xl bg-white shadow-2xl shadow-black/30 ${compact ? 'gap-4 p-5' : 'gap-6 p-6'}`}>
        <div className="flex flex-col gap-1 text-center">
          <h1 className="font-headline text-xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        {children}
      </div>
    </main>
  )
}
