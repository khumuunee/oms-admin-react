import type { ReactNode } from 'react'

export interface AuthLayoutProps {
  brand: string
  title: string
  description: ReactNode
  children: ReactNode
}

/** Нэвтрэх хуудасны голлосон хүрээ. */
export function AuthLayout({ brand, title, description, children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-slate-50 px-4 py-8 font-sans text-slate-900 antialiased">
      <p className="font-headline text-2xl font-extrabold tracking-tight text-blue-600">{brand}</p>
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="font-headline text-xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        {children}
      </div>
    </main>
  )
}
