import type { ReactNode } from 'react'
import { Logo } from '@/components/atoms/Logo'

export interface AuthLayoutProps {
  /** Логоны доорх уриа */
  tagline: string
  title: string
  description: ReactNode
  children: ReactNode
}

/** Нэвтрэх хуудасны хүрээ: логоны хар хөх дэвсгэр, лого, цагаан карт. */
export function AuthLayout({ tagline, title, description, children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[#0e2745] bg-[radial-gradient(circle_at_50%_15%,rgb(37_99_235/0.35),transparent_60%)] px-4 py-8 font-sans text-slate-900 antialiased">
      <div className="flex flex-col items-center gap-2">
        <Logo className="w-32 sm:w-36" />
        <p className="text-center text-xs font-semibold tracking-wide text-blue-100 uppercase">{tagline}</p>
      </div>
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-3xl bg-white p-6 shadow-2xl shadow-black/30">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="font-headline text-xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        {children}
      </div>
    </main>
  )
}
