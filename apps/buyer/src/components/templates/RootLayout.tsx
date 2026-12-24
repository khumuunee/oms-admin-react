import { Outlet } from 'react-router-dom'
import { Button } from '@oms/ui/atoms/Button'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { Toaster } from '@oms/ui/organisms/Toaster'
import { useSessionState, useSessionSync } from '@/hooks/useAuth'
import { SESSION_TEXT } from '@/lib/authMessages'

/** Бүх хуудасны дээрх нийтлэг давхарга (toast г.м.). Session шалгагдтал хуудсыг харуулахгүй. */
export function RootLayout() {
  const { status } = useSessionState()
  const { retry } = useSessionSync()

  return (
    <>
      {status === 'ready' ? (
        <Outlet />
      ) : (
        <main className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 font-sans">
          {status === 'loading' ? (
            <StatusMessage>{SESSION_TEXT.loading}</StatusMessage>
          ) : (
            <>
              <StatusMessage tone="error">{SESSION_TEXT.loadError}</StatusMessage>
              <Button onClick={retry}>{SESSION_TEXT.retry}</Button>
            </>
          )}
        </main>
      )}
      <Toaster />
    </>
  )
}
