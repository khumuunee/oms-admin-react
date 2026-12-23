import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/atoms/Button'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { AddOptionDialog } from '@/components/organisms/AddOptionDialog'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { PageHeader } from '@/components/organisms/PageHeader'
import { PaymentOrderList } from '@/components/organisms/PaymentOrderList'
import { PaymentSummaryCard } from '@/components/organisms/PaymentSummaryCard'
import { StickyActionBar } from '@/components/organisms/StickyActionBar'
import { MainLayout } from '@/components/templates/MainLayout'
import { useApprovePayment, usePayment, useReturnPayment } from '@/hooks/usePayments'
import { useToast } from '@/hooks/useToast'
import { formatMNT } from '@/lib/format'
import { PAYMENT_APPROVE_TEXT, PAYMENT_DETAIL_TEXT as T, PAYMENT_RETURN_DIALOG } from '@/lib/paymentMessages'
import { paymentListPath } from '@/lib/payments'
import type { PaymentsLocationState } from '@/types/payment'

type OpenDialog = 'approve' | 'return' | null

export default function PaymentDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { data: payment, isPending } = usePayment(id)
  const approvePayment = useApprovePayment()
  const returnPayment = useReturnPayment()
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null)

  const isSaving = approvePayment.isPending || returnPayment.isPending
  // Жагсаалт руу буцахад энэ хүсэлт рүү scroll хийж тодруулна.
  const listState = { highlightId: id } satisfies PaymentsLocationState

  const finish = (message: string) => {
    toast.success(message)
    navigate(paymentListPath, { state: listState })
  }

  const handleApprove = () => {
    setOpenDialog(null)
    approvePayment.mutate(id, { onSuccess: () => finish(T.approveSuccess) })
  }

  // Алдаа гарвал бичсэн шалтгаан алдагдахгүйн тулд цонхыг нээлттэй үлдээнэ.
  const handleReturn = (reason: string) =>
    returnPayment.mutate({ id, reason }, { onSuccess: () => finish(T.returnSuccess) })

  return (
    <MainLayout
      header={<PageHeader title={T.title} backTo={paymentListPath} backLabel={T.backLabel} backState={listState} />}
      bottomNav={
        payment?.status === 'new' ? (
          <StickyActionBar>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="dangerSoft"
                onClick={() => setOpenDialog('return')}
                disabled={isSaving}
                className="h-12 disabled:opacity-60"
              >
                {T.return}
              </Button>
              <Button onClick={() => setOpenDialog('approve')} disabled={isSaving} className="h-12 disabled:opacity-60">
                {approvePayment.isPending ? T.approving : T.approve}
              </Button>
            </div>
          </StickyActionBar>
        ) : null
      }
    >
      {payment ? (
        <div className="flex flex-col gap-4">
          <PaymentSummaryCard payment={payment} />
          <PaymentOrderList orders={payment.orders} />
        </div>
      ) : isPending ? (
        <StatusMessage>{T.loading}</StatusMessage>
      ) : (
        <StatusMessage tone="error">{T.loadError}</StatusMessage>
      )}

      <ConfirmDialog
        open={openDialog === 'approve' && payment !== undefined}
        title={PAYMENT_APPROVE_TEXT.title}
        description={payment && `${formatMNT(payment.totalAmount)} ${PAYMENT_APPROVE_TEXT.description}`}
        confirmLabel={PAYMENT_APPROVE_TEXT.confirm}
        onConfirm={handleApprove}
        onCancel={() => setOpenDialog(null)}
      />

      <AddOptionDialog
        open={openDialog === 'return'}
        content={PAYMENT_RETURN_DIALOG}
        isSubmitting={returnPayment.isPending}
        onSubmit={handleReturn}
        onCancel={() => setOpenDialog(null)}
      />

      <AlertDialog
        open={approvePayment.isError || returnPayment.isError}
        title={T.errorTitle}
        description={T.error}
        dismissLabel={T.errorDismiss}
        onClose={() => {
          approvePayment.reset()
          returnPayment.reset()
        }}
      />
    </MainLayout>
  )
}
