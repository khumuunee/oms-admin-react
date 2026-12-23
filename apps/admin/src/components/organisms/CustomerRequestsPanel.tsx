import { useState } from 'react'
import type { EmptyStateContent } from '@oms/shared/types/common'
import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import { useToast } from '@oms/ui/hooks/useToast'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { ConfirmDialog } from '@oms/ui/organisms/ConfirmDialog'
import { AddOptionDialog } from '@/components/organisms/AddOptionDialog'
import { CustomerRequestList } from '@/components/organisms/CustomerRequestList'
import { useApproveCustomerRequest, useReturnCustomerRequest } from '@/hooks/useCustomerRequests'
import { PhoneTakenError } from '@/lib/customerError'
import { CUSTOMER_REQUEST_TEXT as T, REQUEST_APPROVE_TEXT, REQUEST_RETURN_DIALOG } from '@/lib/customerMessages'

export interface CustomerRequestsPanelProps {
  requests: CustomerRequest[]
  emptyContent: EmptyStateContent
}

interface OpenDialog {
  kind: 'approve' | 'return'
  request: CustomerRequest
}

/** Хүсэлтийн жагсаалт + батлах / буцаах цонхнууд. */
export function CustomerRequestsPanel({ requests, emptyContent }: CustomerRequestsPanelProps) {
  const toast = useToast()
  const approveRequest = useApproveCustomerRequest()
  const returnRequest = useReturnCustomerRequest()
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const approving = dialog?.kind === 'approve' ? dialog.request : undefined
  const approveText = approving && REQUEST_APPROVE_TEXT[approving.type]

  const handleApprove = () => {
    if (!approving) return
    setDialog(null)
    approveRequest.mutate(approving.id, { onSuccess: () => toast.success(T.approveSuccess) })
  }

  // Алдаа гарвал бичсэн шалтгаан алдагдахгүйн тулд цонхыг нээлттэй үлдээнэ.
  const handleReturn = (reason: string) => {
    if (!dialog) return
    returnRequest.mutate(
      { id: dialog.request.id, reason },
      {
        onSuccess: () => {
          setDialog(null)
          toast.success(T.returnSuccess)
        },
      },
    )
  }

  return (
    <>
      <CustomerRequestList
        requests={requests}
        onApprove={(request) => setDialog({ kind: 'approve', request })}
        onReturn={(request) => setDialog({ kind: 'return', request })}
        emptyContent={emptyContent}
        approvingId={approveRequest.isPending ? approveRequest.variables : undefined}
        disabled={approveRequest.isPending || returnRequest.isPending}
      />

      <ConfirmDialog
        open={approving !== undefined}
        title={approveText?.title ?? ''}
        description={approving && `${approving.phone} ${approveText?.description}`}
        confirmLabel={T.approve}
        onConfirm={handleApprove}
        onCancel={() => setDialog(null)}
      />

      <AddOptionDialog
        open={dialog?.kind === 'return'}
        content={REQUEST_RETURN_DIALOG}
        isSubmitting={returnRequest.isPending}
        onSubmit={handleReturn}
        onCancel={() => setDialog(null)}
      />

      <AlertDialog
        open={approveRequest.isError || returnRequest.isError}
        title={T.errorTitle}
        description={approveRequest.error instanceof PhoneTakenError ? T.phoneTaken : T.error}
        dismissLabel={T.errorDismiss}
        onClose={() => {
          approveRequest.reset()
          returnRequest.reset()
        }}
      />
    </>
  )
}
