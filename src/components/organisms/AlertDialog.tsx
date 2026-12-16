import { CircleAlert } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Modal } from '@/components/organisms/Modal'

export interface AlertDialogProps {
  open: boolean
  title: string
  description: string
  dismissLabel: string
  onClose: () => void
}

/** Нэг товчтой анхааруулах pop-up (ж: хадгалах үед гарсан алдаа). */
export function AlertDialog({ open, title, description, dismissLabel, onClose }: AlertDialogProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="alert-dialog-title">
      <div role="alertdialog" aria-labelledby="alert-dialog-title" className="flex flex-col items-center gap-3 p-5 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <CircleAlert size={24} aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <h2 id="alert-dialog-title" className="text-lg leading-snug font-bold text-slate-900">
            {title}
          </h2>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
        <Button onClick={onClose} autoFocus className="mt-1 h-11 w-full">
          {dismissLabel}
        </Button>
      </div>
    </Modal>
  )
}
