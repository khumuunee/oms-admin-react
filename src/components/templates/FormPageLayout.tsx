import type { ReactNode } from 'react'
import { Button } from '@/components/atoms/Button'
import { PageHeader } from '@/components/organisms/PageHeader'
import { StickyActionBar } from '@/components/organisms/StickyActionBar'
import { MainLayout } from '@/components/templates/MainLayout'

export interface FormPageLayoutProps {
  title: string
  backTo: string
  backLabel?: string
  /** Буцах линкээр дамжуулах router state (ж: жагсаалтад тодруулах id) */
  backState?: unknown
  /** Доод "Хадгалах" товчийг холбох `<form id>`. Өгөхгүй бол товч харагдахгүй. */
  formId?: string
  submitLabel: string
  isSubmitting?: boolean
  /** Жишээ нь сонголт хийгээгүй үед товчийг идэвхгүй болгоно. */
  submitDisabled?: boolean
  children: ReactNode
}

/** Буцах товчтой толгой + доод тогтмол "Хадгалах" мөртэй дэд хуудасны хүрээ. */
export function FormPageLayout({
  title,
  backTo,
  backLabel,
  backState,
  formId,
  submitLabel,
  isSubmitting = false,
  submitDisabled = false,
  children,
}: FormPageLayoutProps) {
  return (
    <MainLayout
      header={<PageHeader title={title} backTo={backTo} backLabel={backLabel} backState={backState} />}
      bottomNav={
        formId ? (
          <StickyActionBar>
            <Button type="submit" form={formId} disabled={isSubmitting || submitDisabled} className="h-12 w-full disabled:opacity-60">
              {submitLabel}
            </Button>
          </StickyActionBar>
        ) : null
      }
    >
      {children}
    </MainLayout>
  )
}
