import { useEffect, useRef, type ReactNode } from 'react'
import { CircleAlert, TriangleAlert, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Modal } from '@/components/organisms/Modal'

export type AlertDialogTone = 'error' | 'warning'

export interface AlertDialogProps {
  open: boolean
  title: string
  description: ReactNode
  dismissLabel: string
  onClose: () => void
  tone?: AlertDialogTone
}

const toneStyles: Record<AlertDialogTone, { icon: LucideIcon; className: string }> = {
  error: { icon: CircleAlert, className: 'bg-red-50 text-red-600' },
  warning: { icon: TriangleAlert, className: 'bg-amber-100 text-amber-600' },
}

/** Нэг товчтой анхааруулах pop-up (ж: хадгалах үед гарсан алдаа). */
export function AlertDialog({ open, title, description, dismissLabel, onClose, tone = 'error' }: AlertDialogProps) {
  const { icon: Icon, className } = toneStyles[tone]
  const dismissRef = useRef<HTMLButtonElement>(null)

  // `showModal()` эхний элементийг (ж: тайлбар доторх холбоос) focus хийдэг тул товч руу шилжүүлнэ.
  useEffect(() => {
    if (open) dismissRef.current?.focus()
  }, [open])

  return (
    <Modal open={open} onClose={onClose} labelledBy="alert-dialog-title">
      <div role="alertdialog" aria-labelledby="alert-dialog-title" className="flex flex-col items-center gap-3 p-5 text-center">
        <span className={`flex size-12 items-center justify-center rounded-full ${className}`}>
          <Icon size={24} aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 id="alert-dialog-title" className="text-lg leading-snug font-bold text-slate-900">
            {title}
          </h2>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        <Button ref={dismissRef} onClick={onClose} className="mt-1 h-11 w-full">
          {dismissLabel}
        </Button>
      </div>
    </Modal>
  )
}
