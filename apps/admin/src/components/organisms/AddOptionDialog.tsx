import { useId, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { IconButton } from '@/components/atoms/IconButton'
import { Input } from '@/components/atoms/Input'
import { FormField } from '@/components/molecules/FormField'
import { Modal } from '@/components/organisms/Modal'
import type { AddOptionDialogContent } from '@/types/common'

export interface AddOptionDialogProps {
  open: boolean
  content: AddOptionDialogContent
  onSubmit: (name: string) => void
  onCancel: () => void
  isSubmitting?: boolean
  closeLabel?: string
}

/** "Шинэ ангилал / улс нэмэх" pop-up. */
export function AddOptionDialog({ open, onCancel, ...rest }: AddOptionDialogProps) {
  return (
    <Modal open={open} onClose={onCancel} labelledBy="add-option-dialog-title">
      {/* Modal хаагдахад unmount болж input цэвэрлэгдэнэ */}
      <AddOptionForm onCancel={onCancel} {...rest} />
    </Modal>
  )
}

function AddOptionForm({
  content,
  onSubmit,
  onCancel,
  isSubmitting = false,
  closeLabel = 'Хаах',
}: Omit<AddOptionDialogProps, 'open'>) {
  const [name, setName] = useState('')
  const inputId = useId()

  return (
    <form
      className="flex flex-col gap-4 p-5"
      onSubmit={(e) => {
        e.preventDefault()
        const trimmed = name.trim()
        if (trimmed) onSubmit(trimmed)
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 id="add-option-dialog-title" className="text-lg leading-snug font-bold text-slate-900">
            {content.title}
          </h2>
          <p className="text-xs text-slate-500">{content.description}</p>
        </div>
        <IconButton icon={X} label={closeLabel} variant="muted" onClick={onCancel} />
      </div>

      <FormField label={content.fieldLabel} htmlFor={inputId} required>
        <Input
          id={inputId}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={content.placeholder}
          required
          autoFocus
        />
      </FormField>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <Button variant="secondary" onClick={onCancel} className="h-11 border border-slate-200 text-slate-900">
          {content.cancelLabel}
        </Button>
        <Button type="submit" disabled={isSubmitting || !name.trim()} className="h-11 disabled:opacity-60">
          {content.submitLabel}
        </Button>
      </div>
    </form>
  )
}
