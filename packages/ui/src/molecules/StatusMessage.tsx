export type StatusMessageTone = 'muted' | 'error'

export interface StatusMessageProps {
  children: string
  tone?: StatusMessageTone
}

export function StatusMessage({ children, tone = 'muted' }: StatusMessageProps) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={`py-6 text-center text-sm ${tone === 'error' ? 'text-red-600' : 'text-slate-500'}`}
    >
      {children}
    </p>
  )
}
