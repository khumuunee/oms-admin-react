import { Wallet } from 'lucide-react'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { PAYMENT_PAGE_TITLE, PAYMENT_PENDING } from '@/lib/paymentMessages'

export default function PaymentsPage() {
  return (
    <MainLayout header={<PageHeader title={PAYMENT_PAGE_TITLE} />}>
      <EmptyState icon={Wallet} title={PAYMENT_PENDING.title} description={PAYMENT_PENDING.description} />
    </MainLayout>
  )
}
