import type { ReactNode } from 'react'
import { OrderStatusBadge } from '@/components/molecules/OrderStatusBadge'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import type { OrderStatus } from '@/types/order'

export interface OrderFormLayoutProps {
  title: string
  subtitle: string
  backTo: string
  backLabel: string
  /** Толгойн баруун талд харагдах төлөв */
  status?: OrderStatus
  /** Доод тогтмол мөр (`OrderSummaryBar`) */
  summary?: ReactNode
  children: ReactNode
}

/** Захиалга үүсгэх / засах хуудасны нийтлэг хүрээ. */
export function OrderFormLayout({
  title,
  subtitle,
  backTo,
  backLabel,
  status,
  summary = null,
  children,
}: OrderFormLayoutProps) {
  return (
    <MainLayout
      header={
        <PageHeader
          title={title}
          subtitle={subtitle}
          backTo={backTo}
          backLabel={backLabel}
          action={status && <OrderStatusBadge status={status} />}
        />
      }
      bottomNav={summary}
    >
      {children}
    </MainLayout>
  )
}
