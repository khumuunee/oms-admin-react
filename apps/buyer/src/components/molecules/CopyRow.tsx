import { Copy } from 'lucide-react'
import { IconButton } from '@oms/ui/atoms/IconButton'
import { useToast } from '@oms/ui/hooks/useToast'
import { COPY_TEXT } from '@/lib/paymentMessages'

export interface CopyRowProps {
  label: string
  /** Харагдах утга */
  value: string
  /** Хуулагдах утга; өгөөгүй бол `value` */
  copyValue?: string
}

/** "Шошго, утга" мөр, баруун талдаа хуулах товчтой. */
export function CopyRow({ label, value, copyValue = value }: CopyRowProps) {
  const toast = useToast()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue)
      toast.success(`${label} ${COPY_TEXT.copied}`)
    } catch {
      toast.error(COPY_TEXT.error)
    }
  }

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-xs text-slate-500">{label}</span>
        <span className="text-[15px] leading-5 font-semibold break-all text-slate-900 tabular-nums">{value}</span>
      </div>
      <IconButton icon={Copy} label={`${label} ${COPY_TEXT.copy}`} variant="soft" onClick={() => void copy()} />
    </div>
  )
}
