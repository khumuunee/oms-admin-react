import { Archive, Plus } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { EmptyState } from '@/components/molecules/EmptyState'
import { EMPTY_CATALOG_CONTENT } from '@/lib/productMessages'
import type { EmptyStateContent } from '@/types/common'

export interface EmptyCatalogProps {
  onAdd: () => void
  content?: EmptyStateContent
  className?: string
}

/** Ямар ч бараа бүртгэгдээгүй үеийн төлөв. */
export function EmptyCatalog({ onAdd, content = EMPTY_CATALOG_CONTENT, className = 'my-auto' }: EmptyCatalogProps) {
  return (
    <EmptyState
      variant="prominent"
      icon={Archive}
      title={content.title}
      description={content.description}
      className={className}
      action={
        content.actionLabel && (
          <Button onClick={onAdd} className="h-12 w-full">
            <Plus size={16} aria-hidden="true" />
            {content.actionLabel}
          </Button>
        )
      }
    />
  )
}
