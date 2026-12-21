import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { PageHeader } from '@/components/organisms/PageHeader'
import { PaymentFilters } from '@/components/organisms/PaymentFilters'
import { PaymentList } from '@/components/organisms/PaymentList'
import { MainLayout } from '@/components/templates/MainLayout'
import { usePaymentFilters } from '@/hooks/usePaymentFilters'
import { usePayments } from '@/hooks/usePayments'
import { EMPTY_FILTERED_PAYMENTS, EMPTY_PAYMENTS, PAYMENT_PAGE_TEXT as T } from '@/lib/paymentMessages'
import { PAYMENT_STATUS_OPTIONS, paymentDetailPath } from '@/lib/payments'
import { toMarketOptions } from '@/lib/shipments'
import type { PaymentsLocationState } from '@/types/payment'

export default function PaymentsPage() {
  const { data: payments = [], isPending, isError } = usePayments()
  const { filters, updateFilter, filtered } = usePaymentFilters(payments)
  const marketOptions = useMemo(() => toMarketOptions(payments.map((p) => p.customer)), [payments])
  const navigate = useNavigate()
  const { state } = useLocation()
  const highlightId = (state as PaymentsLocationState | null)?.highlightId

  return (
    <MainLayout header={<PageHeader title={T.title} badge={`${filtered.length} ${T.countSuffix}`} />}>
      <PaymentFilters
        filters={filters}
        onChange={updateFilter}
        marketOptions={marketOptions}
        statusOptions={PAYMENT_STATUS_OPTIONS}
      />

      {isPending ? (
        <StatusMessage>{T.loading}</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">{T.loadError}</StatusMessage>
      ) : (
        <PaymentList
          payments={filtered}
          getDetailPath={(p) => paymentDetailPath(p.id)}
          emptyContent={payments.length === 0 ? EMPTY_PAYMENTS : EMPTY_FILTERED_PAYMENTS}
          highlightId={highlightId}
          // state-ийг цэвэрлэнэ: refresh / буцах үед дахин тодрохгүй
          onHighlightEnd={() => navigate('.', { replace: true, state: null, preventScrollReset: true })}
        />
      )}
    </MainLayout>
  )
}
