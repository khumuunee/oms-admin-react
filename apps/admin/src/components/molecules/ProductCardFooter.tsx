import { ChevronRight, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatMNT } from '@oms/shared/lib/format'
import { Button } from '@oms/ui/atoms/Button'
import { buttonClasses } from '@oms/ui/lib/styles'

export interface ProductCardFooterProps {
  unitPrice: number
  detailTo: string
  onDelete: () => void
  deleteAriaLabel: string
}

export function ProductCardFooter({ unitPrice, detailTo, onDelete, deleteAriaLabel }: ProductCardFooterProps) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-1">
      <span className="text-xs text-slate-500 tabular-nums">1 ширхэг ≈ {formatMNT(unitPrice)}</span>
      <div className="flex items-center gap-1.5">
        <Button variant="dangerSoft" size="sm" onClick={onDelete} aria-label={deleteAriaLabel}>
          <Trash2 size={14} aria-hidden="true" />
          Устгах
        </Button>
        <Link to={detailTo} className={buttonClasses('soft', 'sm')}>
          Дэлгэрэнгүй
          <ChevronRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
