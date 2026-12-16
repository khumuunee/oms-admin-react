import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatMNT } from '@/lib/format'
import { buttonClasses } from '@/lib/styles'

export interface ProductCardFooterProps {
  unitPrice: number
  detailTo: string
}

export function ProductCardFooter({ unitPrice, detailTo }: ProductCardFooterProps) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-1">
      <span className="text-xs text-slate-500 tabular-nums">1 ширхэг ≈ {formatMNT(unitPrice)}</span>
      <Link to={detailTo} className={buttonClasses('soft', 'sm')}>
        Дэлгэрэнгүй
        <ChevronRight size={14} aria-hidden="true" />
      </Link>
    </div>
  )
}
