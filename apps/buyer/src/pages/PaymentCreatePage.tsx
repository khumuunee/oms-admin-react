import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { formatMNT } from '@oms/shared/lib/format'
import { Button } from '@oms/ui/atoms/Button'
import { useToast } from '@oms/ui/hooks/useToast'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { ConfirmDialog } from '@oms/ui/organisms/ConfirmDialog'
import { PaymentOrderList } from '@oms/ui/organisms/PaymentOrderList'
import { StickyActionBar } from '@oms/ui/organisms/StickyActionBar'
import { BankAccountCard } from '@/components/organisms/BankAccountCard'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useSession } from '@/hooks/useAuth'
import { useBankAccount, useCreatePayment, useCreditSummary } from '@/hooks/usePayments'
import { paymentListPath, paymentRequestsPath } from '@/lib/navigation'
import { BANK_ACCOUNT_TEXT, CREATE_PAYMENT_TEXT as T, PAYMENT_PAGE_TEXT } from '@/lib/paymentMessages'
import { sumPaymentOrders } from '@/lib/payments'
import type { PaymentCreateLocationState, PaymentsLocationState } from '@/types/payment'

/** Сонгосон захиалгуудын мөнгийг шилжүүлэх данс харуулж, төлбөрийн хүсэлт илгээнэ. */
export default function PaymentCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { state } = useLocation()
  const orderIds = (state as PaymentCreateLocationState | null)?.orderIds ?? []
  const user = useSession()?.user
  const { summary, isError } = useCreditSummary()
  const { data: account, isError: isAccountError } = useBankAccount()
  const createPayment = useCreatePayment()
  const [confirming, setConfirming] = useState(false)

  const orders = summary?.payableOrders.filter((o) => orderIds.includes(o.orderId)) ?? []
  const total = sumPaymentOrders(orders)

  // Илгээсний дараа захиалгууд жагсаалтаас гардаг тул зөвхөн илгээхээс өмнө шалгана.
  if (orderIds.length === 0 || (summary && orders.length === 0 && createPayment.isIdle)) {
    return <Navigate to={paymentListPath} replace />
  }

  const submit = () => {
    setConfirming(false)
    createPayment.mutate(
      { orderIds: orders.map((o) => o.orderId) },
      {
        onSuccess: ({ id }) => {
          toast.success(T.success)
          navigate(paymentRequestsPath, { replace: true, state: { highlightId: id } satisfies PaymentsLocationState })
        },
      },
    )
  }

  return (
    <MainLayout
      header={<PageHeader title={T.title} backTo={paymentListPath} backLabel={T.backLabel} />}
      bottomNav={
        <StickyActionBar>
          <Button
            onClick={() => setConfirming(true)}
            disabled={!account || orders.length === 0 || createPayment.isPending}
            className="h-12 w-full disabled:opacity-60"
          >
            {createPayment.isPending ? T.submitting : T.submit}
          </Button>
        </StickyActionBar>
      }
    >
      {summary && user ? (
        <>
          {account ? (
            <BankAccountCard account={account} amount={total} description={user.phone} />
          ) : (
            <StatusMessage tone={isAccountError ? 'error' : 'muted'}>
              {isAccountError ? BANK_ACCOUNT_TEXT.loadError : BANK_ACCOUNT_TEXT.loading}
            </StatusMessage>
          )}
          <PaymentOrderList orders={orders} />
        </>
      ) : (
        <StatusMessage tone={isError ? 'error' : 'muted'}>
          {isError ? PAYMENT_PAGE_TEXT.loadError : PAYMENT_PAGE_TEXT.loading}
        </StatusMessage>
      )}

      <ConfirmDialog
        open={confirming}
        title={T.confirmTitle}
        description={`${formatMNT(total)} ${T.confirmDescription}`}
        confirmLabel={T.confirm}
        cancelLabel={T.cancel}
        onConfirm={submit}
        onCancel={() => setConfirming(false)}
      />

      <AlertDialog
        open={createPayment.isError}
        title={T.errorTitle}
        description={T.error}
        dismissLabel={T.errorDismiss}
        onClose={createPayment.reset}
      />
    </MainLayout>
  )
}
