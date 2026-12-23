import { TriangleAlert } from 'lucide-react'
import { Button } from '@oms/ui/atoms/Button'
import { CART_BLOCKED_TEXT } from '@/lib/cartMessages'

export interface CartBlockedNoticeProps {
  onRemove: () => void
}

/** Дууссан эсвэл каталогоос хасагдсан бараатай үед: бүгдийг нь нэг дор хасах боломж. */
export function CartBlockedNotice({ onRemove }: CartBlockedNoticeProps) {
  return (
    <section role="alert" className="flex flex-col gap-3 rounded-xl border border-amber-400 bg-amber-50 p-3">
      <div className="flex items-start gap-2 text-amber-950">
        <TriangleAlert size={20} aria-hidden="true" className="shrink-0" />
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">{CART_BLOCKED_TEXT.title}</p>
          <p className="text-xs">{CART_BLOCKED_TEXT.description}</p>
        </div>
      </div>
      <Button variant="outline" onClick={onRemove}>
        {CART_BLOCKED_TEXT.remove}
      </Button>
    </section>
  )
}
