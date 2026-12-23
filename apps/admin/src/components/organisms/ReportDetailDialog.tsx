import { useId, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { IconButton } from '@/components/atoms/IconButton'
import { Modal } from '@/components/organisms/Modal'
import { REPORT_DIALOG_TEXT } from '@/lib/reportMessages'

export interface ReportDetailDialogProps {
  open: boolean
  title: string
  subtitle: string
  onClose: () => void
  /** Гүйлгэгдэх жагсаалт */
  children: ReactNode
}

/** Тайлангийн үзүүлэлтийн задаргааг харуулах цонх (зөвхөн харах). */
export function ReportDetailDialog({ open, title, subtitle, onClose, children }: ReportDetailDialogProps) {
  const titleId = useId()

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId} className="overflow-hidden md:max-w-lg">
      <div className="flex max-h-[80dvh] flex-col">
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
          <div className="flex min-w-0 flex-col">
            <h2 id={titleId} className="truncate font-headline text-lg leading-6 font-bold tracking-tight text-slate-900">
              {title}
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{subtitle}</span>
          </div>
          <IconButton icon={X} label={REPORT_DIALOG_TEXT.closeLabel} variant="muted" onClick={onClose} />
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain bg-slate-50 p-3">{children}</div>
      </div>
    </Modal>
  )
}
