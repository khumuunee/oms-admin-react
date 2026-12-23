import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { IconButton } from '@/components/atoms/IconButton'
import { Modal } from '@/components/organisms/Modal'
import type { ButtonVariant } from '@/lib/styles'

export interface ConfirmDialogProps {
  open: boolean
  title: string
  description?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  confirmVariant?: ButtonVariant
  onConfirm: () => void
  onCancel: () => void
  /** Баруун дээд "×" товчны aria-label */
  closeLabel?: string
}

/** Баталгаажуулах pop-up — `AddOptionDialog`-той ижил загвар (гарчиг + ×, доор 2 товч). */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Тийм',
  cancelLabel = 'Болих',
  confirmVariant = 'primary',
  onConfirm,
  onCancel,
  closeLabel = 'Хаах',
}: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onCancel} labelledBy="confirm-dialog-title">
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <h2 id="confirm-dialog-title" className="min-w-0 pt-2 text-lg leading-snug font-bold text-slate-900">
            {title}
          </h2>
          <IconButton icon={X} label={closeLabel} variant="muted" onClick={onCancel} />
        </div>

        {description && <p className="text-sm text-slate-600">{description}</p>}

        <div className="grid grid-cols-2 gap-2 pt-1">
          <Button
            variant="secondary"
            onClick={onCancel}
            autoFocus
            className="h-11 border border-slate-200 text-slate-900"
          >
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} onClick={onConfirm} className="h-11">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
