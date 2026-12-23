import { TriangleAlert } from 'lucide-react'
import { Button } from '@oms/ui/atoms/Button'
import { BLOCKED_ITEMS_TEXT } from '@/lib/orderMessages'

export interface BlockedItemsNoticeProps {
  onRemove: () => void
}

/** Дууссан эсвэл каталогоос хасагдсан бараатай үед: бүгдийг нь нэг дор хасах боломж. */
export function BlockedItemsNotice({ onRemove }: BlockedItemsNoticeProps) {
  return (
    <section role="alert" className="flex flex-col gap-3 rounded-xl border border-amber-400 bg-amber-50 p-3">
      <div className="flex items-start gap-2 text-amber-950">
        <TriangleAlert size={20} aria-hidden="true" className="shrink-0" />
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">{BLOCKED_ITEMS_TEXT.title}</p>
          <p className="text-xs">{BLOCKED_ITEMS_TEXT.description}</p>
        </div>
      </div>
      <Button variant="outline" onClick={onRemove}>
        {BLOCKED_ITEMS_TEXT.remove}
      </Button>
    </section>
  )
}
