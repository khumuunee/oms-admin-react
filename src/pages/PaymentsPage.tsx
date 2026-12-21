import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FilterChips } from '@/components/molecules/FilterChips'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { PageHeader } from '@/components/organisms/PageHeader'
import { PaymentList } from '@/components/organisms/PaymentList'
import { MainLayout } from '@/components/templates/MainLayout'
import { usePayments } from '@/hooks/usePayments'
import { EMPTY_FILTERED_PAYMENTS, EMPTY_PAYMENTS, PAYMENT_PAGE_TEXT as T } from '@/lib/paymentMessages'
import { filterPayments, PAYMENT_STATUS_OPTIONS, paymentDetailPath } from '@/lib/payments'
import type { PaymentsLocationState, PaymentStatusFilter } from '@/types/payment'

export default function PaymentsPage() {
  const { data: payments = [], isPending, isError } = usePayments()
  const [status, setStatus] = useState<PaymentStatusFilter>('all')
  const navigate = useNavigate()
  const { state } = useLocation()
  const highlightId = (state as PaymentsLocationState | null)?.highlightId
  const filtered = filterPayments(payments, status)

  return (
    <MainLayout header={<PageHeader title={T.title} badge={`${filtered.length} ${T.countSuffix}`} />}>
      <FilterChips value={status} options={PAYMENT_STATUS_OPTIONS} onChange={setStatus} label={T.statusLabel} />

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
