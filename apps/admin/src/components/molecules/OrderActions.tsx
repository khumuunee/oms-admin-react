import { Check, Eye, Pencil, Truck, Undo2, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { OrderStatus } from '@oms/shared/types/order'
import { IconButton } from '@oms/ui/atoms/IconButton'
import { iconButtonClasses } from '@oms/ui/lib/styles'
import { PrintSlipButton } from '@/components/molecules/PrintSlipButton'
import { ORDER_CARD_TEXT } from '@/lib/orderMessages'

export interface OrderActionsProps {
  status: OrderStatus
  detailTo: string
  onStatusChange: (status: OrderStatus) => void
  /** Падаан хэвлэх цонхыг нээнэ. */
  onPrint: () => void
  /** Төлөв солигдож байх үед товчнуудыг түгжинэ. */
  disabled?: boolean
  className?: string
}

interface StatusAction {
  label: string
  icon: LucideIcon
  next: OrderStatus
}

/** Төлөв бүрээс хийж болох шилжилтүүд. */
const statusActions: Record<OrderStatus, StatusAction[]> = {
  new: [{ label: ORDER_CARD_TEXT.confirm, icon: Check, next: 'confirmed' }],
  confirmed: [
    { label: ORDER_CARD_TEXT.revert, icon: Undo2, next: 'new' },
    { label: ORDER_CARD_TEXT.handOver, icon: Truck, next: 'handed-over' },
  ],
  'handed-over': [{ label: ORDER_CARD_TEXT.revert, icon: Undo2, next: 'confirmed' }],
}

export function OrderActions({
  status,
  detailTo,
  onStatusChange,
  onPrint,
  disabled = false,
  className = '',
}: OrderActionsProps) {
  const isReadOnly = status === 'handed-over'
  const LinkIcon = isReadOnly ? Eye : Pencil
  const linkLabel = isReadOnly ? ORDER_CARD_TEXT.view : ORDER_CARD_TEXT.edit

  return (
    <div className={`flex shrink-0 items-center gap-1 ${className}`}>
      <Link to={detailTo} aria-label={linkLabel} title={linkLabel} className={iconButtonClasses('outline', 'wide')}>
        <LinkIcon size={16} aria-hidden="true" />
      </Link>
      <PrintSlipButton onClick={onPrint} />
      {statusActions[status].map(({ label, icon, next }) => (
        <IconButton
          key={next}
          icon={icon}
          label={label}
          title={label}
          variant="outline"
          size="wide"
          disabled={disabled}
          onClick={() => onStatusChange(next)}
        />
      ))}
    </div>
  )
}
