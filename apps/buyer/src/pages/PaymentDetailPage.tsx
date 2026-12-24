import { useParams } from 'react-router-dom'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { PaymentOrderList } from '@oms/ui/organisms/PaymentOrderList'
import { PageHeader } from '@/components/organisms/PageHeader'
import { PaymentSummaryCard } from '@/components/organisms/PaymentSummaryCard'
import { MainLayout } from '@/components/templates/MainLayout'
import { useMyPayment } from '@/hooks/usePayments'
import { paymentRequestsPath } from '@/lib/navigation'
import { PAYMENT_DETAIL_TEXT as T } from '@/lib/paymentMessages'
import type { PaymentsLocationState } from '@/types/payment'

export default function PaymentDetailPage() {
  const { id = '' } = useParams()
  const { data: payment, isError } = useMyPayment(id)

  return (
    <MainLayout
      header={
        <PageHeader
          title={T.title}
          backTo={paymentRequestsPath}
          backLabel={T.backLabel}
          backState={{ highlightId: id } satisfies PaymentsLocationState}
        />
      }
      bottomNav={null}
    >
      {payment ? (
        <>
          <PaymentSummaryCard payment={payment} />
          <PaymentOrderList orders={payment.orders} />
        </>
      ) : (
        <StatusMessage tone={isError ? 'error' : 'muted'}>{isError ? T.loadError : T.loading}</StatusMessage>
      )}
    </MainLayout>
  )
}
