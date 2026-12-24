import { Wallet } from 'lucide-react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { EmptyState } from '@oms/ui/molecules/EmptyState'
import { SegmentedControl } from '@oms/ui/molecules/SegmentedControl'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { CreditBalanceCard } from '@/components/organisms/CreditBalanceCard'
import { PageHeader } from '@/components/organisms/PageHeader'
import { PayableOrderList } from '@/components/organisms/PayableOrderList'
import { PaymentCard } from '@/components/organisms/PaymentCard'
import { PaymentSelectionBar } from '@/components/organisms/PaymentSelectionBar'
import { MainLayout } from '@/components/templates/MainLayout'
import { useCreditSummary, useMyPayments } from '@/hooks/usePayments'
import { usePaymentSelection } from '@/hooks/usePaymentSelection'
import { paymentCreatePath, paymentDetailPath } from '@/lib/navigation'
import {
  EMPTY_PAYABLE_ORDERS,
  EMPTY_PAYMENTS,
  PAYMENT_CARD_TEXT,
  PAYMENT_PAGE_TEXT as T,
  PAYMENT_TABS,
} from '@/lib/paymentMessages'
import type { PaymentCreateLocationState, PaymentsLocationState, PaymentTab } from '@/types/payment'

export default function PaymentsPage() {
  const { summary, isError } = useCreditSummary()
  const { data: payments = [] } = useMyPayments()
  const { selected, toggle, toggleAll } = usePaymentSelection(summary?.payableOrders ?? [])
  const navigate = useNavigate()
  const { state, search } = useLocation()
  const highlightId = (state as PaymentsLocationState | null)?.highlightId
  const [searchParams, setSearchParams] = useSearchParams()
  const tab: PaymentTab = searchParams.get('tab') === 'requests' ? 'requests' : 'credit'

  const changeTab = (next: PaymentTab) =>
    setSearchParams(
      (prev) => {
        if (next === 'credit') prev.delete('tab')
        else prev.set('tab', next)
        return prev
      },
      { replace: true },
    )

  const pay = () =>
    navigate(paymentCreatePath, {
      state: { orderIds: selected.map((o) => o.orderId) } satisfies PaymentCreateLocationState,
    })

  return (
    <MainLayout
      header={<PageHeader title={T.title} />}
      // `undefined` үед үндсэн доод цэс харагдана.
      bottomNav={
        tab === 'credit' && selected.length > 0 ? <PaymentSelectionBar selected={selected} onPay={pay} /> : undefined
      }
    >
      {summary && (
        <CreditBalanceCard
          balance={summary.balance}
          orderCount={summary.orderCount}
          pendingAmount={summary.pendingAmount}
        />
      )}
      <SegmentedControl value={tab} options={PAYMENT_TABS} onChange={changeTab} label={T.tabsLabel} />

      {!summary ? (
        <StatusMessage tone={isError ? 'error' : 'muted'}>{isError ? T.loadError : T.loading}</StatusMessage>
      ) : tab === 'credit' ? (
        summary.payableOrders.length === 0 ? (
          <EmptyState icon={Wallet} title={EMPTY_PAYABLE_ORDERS.title} description={EMPTY_PAYABLE_ORDERS.description} />
        ) : (
          <PayableOrderList
            orders={summary.payableOrders}
            selected={selected}
            onToggle={toggle}
            onToggleAll={toggleAll}
          />
        )
      ) : payments.length === 0 ? (
        <EmptyState icon={Wallet} title={EMPTY_PAYMENTS.title} description={EMPTY_PAYMENTS.description} />
      ) : (
        <section aria-label={PAYMENT_CARD_TEXT.listLabel} className="grid grid-cols-1 gap-3">
          {payments.map((payment) => (
            <PaymentCard
              key={payment.id}
              payment={payment}
              detailTo={paymentDetailPath(payment.id)}
              isHighlighted={payment.id === highlightId}
              // state-ийг цэвэрлэнэ (табыг хэвээр үлдээнэ): refresh / буцах үед дахин тодрохгүй
              onHighlightEnd={() => navigate({ search }, { replace: true, state: null, preventScrollReset: true })}
            />
          ))}
        </section>
      )}
    </MainLayout>
  )
}
