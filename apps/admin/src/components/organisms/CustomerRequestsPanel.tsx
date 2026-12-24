import { useState } from 'react'
import type { EmptyStateContent } from '@oms/shared/types/common'
import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import { useToast } from '@oms/ui/hooks/useToast'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { ConfirmDialog } from '@oms/ui/organisms/ConfirmDialog'
import { AddOptionDialog } from '@oms/ui/organisms/AddOptionDialog'
import { ApproveRequestDialog } from '@/components/organisms/ApproveRequestDialog'
import { CustomerRequestList } from '@/components/organisms/CustomerRequestList'
import { useApproveCustomerRequest, useReturnCustomerRequest } from '@/hooks/useCustomerRequests'
import { PhoneTakenError } from '@/lib/customerError'
import { CustomerRequestError } from '@/lib/customerRequestError'
import { CUSTOMER_REQUEST_TEXT as T, REQUEST_APPROVE_TEXT, REQUEST_ERROR_TEXT, REQUEST_RETURN_DIALOG } from '@/lib/customerMessages'
import type { RequestApproval } from '@/types/customerRequest'

function getErrorText(error: Error | null): string {
  if (error instanceof PhoneTakenError) return T.phoneTaken
  return error instanceof CustomerRequestError ? REQUEST_ERROR_TEXT[error.code] : T.error
}

export interface CustomerRequestsPanelProps {
  requests: CustomerRequest[]
  emptyContent: EmptyStateContent
  /** Дугаар бүрийн шийдвэрлээгүй хүсэлтийн тоо */
  pendingCounts: Map<string, number>
}

interface OpenDialog {
  kind: 'approve' | 'return'
  request: CustomerRequest
}

/** Хүсэлтийн жагсаалт + батлах / буцаах цонхнууд. */
export function CustomerRequestsPanel({ requests, emptyContent, pendingCounts }: CustomerRequestsPanelProps) {
  const toast = useToast()
  const approveRequest = useApproveCustomerRequest()
  const returnRequest = useReturnCustomerRequest()
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const approving = dialog?.kind === 'approve' ? dialog.request : undefined
  // Блок гаргах нь төхөөрөмж зөвшөөрөхгүй тул энгийн баталгаажуулалт хангалттай.
  const unblocking = approving?.type === 'pin-unblock' ? approving : undefined
  const error = approveRequest.error ?? returnRequest.error
  const isWrongCode = error instanceof CustomerRequestError && error.code === 'wrong-code'

  const approve = ({ id }: CustomerRequest, approval: RequestApproval) => {
    if (approveRequest.isPending) return
    approveRequest.mutate(
      { id, approval },
      {
        onSuccess: () => {
          setDialog(null)
          toast.success(T.approveSuccess)
        },
        // Буруу кодыг цонхон дээр нь засуулна, бусад алдааг тусдаа цонхоор харуулна.
        onError: (e) => {
          if (!(e instanceof CustomerRequestError && e.code === 'wrong-code')) setDialog(null)
        },
      },
    )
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
        // Хүсэлт өөр газар шийдвэрлэгдсэн бол дахин оролдох утгагүй.
        onError: (e) => {
          if (e instanceof CustomerRequestError) setDialog(null)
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
        pendingCounts={pendingCounts}
        approvingId={approveRequest.isPending ? approveRequest.variables.id : undefined}
        disabled={approveRequest.isPending || returnRequest.isPending}
      />

      <ConfirmDialog
        open={unblocking !== undefined && !approveRequest.isPending}
        title={REQUEST_APPROVE_TEXT['pin-unblock'].title}
        description={unblocking && `${unblocking.phone} ${REQUEST_APPROVE_TEXT['pin-unblock'].description}`}
        confirmLabel={T.approve}
        onConfirm={() => unblocking && approve(unblocking, { phoneConfirmed: false })}
        onCancel={() => setDialog(null)}
      />

      <ApproveRequestDialog
        request={unblocking ? undefined : approving}
        isSubmitting={approveRequest.isPending}
        codeError={isWrongCode ? REQUEST_ERROR_TEXT['wrong-code'] : undefined}
        onCodeChange={() => {
          if (!approveRequest.isPending) approveRequest.reset()
        }}
        onSubmit={(approval) => approving && approve(approving, approval)}
        onCancel={() => {
          if (approveRequest.isPending) return
          approveRequest.reset()
          setDialog(null)
        }}
      />

      <AddOptionDialog
        open={dialog?.kind === 'return'}
        content={REQUEST_RETURN_DIALOG}
        isSubmitting={returnRequest.isPending}
        onSubmit={handleReturn}
        onCancel={() => setDialog(null)}
      />

      <AlertDialog
        open={error !== null && !isWrongCode}
        title={T.errorTitle}
        description={getErrorText(error)}
        dismissLabel={T.errorDismiss}
        onClose={() => {
          approveRequest.reset()
          returnRequest.reset()
        }}
      />
    </>
  )
}
