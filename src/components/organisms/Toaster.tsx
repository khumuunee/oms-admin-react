import { ToastItem } from '@/components/molecules/ToastItem'
import { useToast, useToasts } from '@/hooks/useToast'

export interface ToasterProps {
  className?: string
}

/** Дэлгэцийн дээд талд toast-уудыг харуулна. Router-ийн root-д нэг удаа байрлуулна. */
export function Toaster({ className = '' }: ToasterProps) {
  const toasts = useToasts()
  const { dismiss } = useToast()

  if (toasts.length === 0) return null

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 top-3 z-50 mx-auto flex w-full max-w-sm flex-col gap-2 px-4 ${className}`}
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} tone={t.tone} message={t.message} onDismiss={() => dismiss(t.id)} />
      ))}
    </div>
  )
}
