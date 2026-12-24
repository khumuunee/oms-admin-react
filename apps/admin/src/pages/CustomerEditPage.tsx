import { useNavigate, useParams } from 'react-router-dom'
import { useToast } from '@oms/ui/hooks/useToast'
import { cardClasses } from '@oms/ui/lib/styles'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { CustomerForm } from '@oms/ui/organisms/CustomerForm'
import { FormPageLayout } from '@/components/templates/FormPageLayout'
import { useCustomer, useCustomers, useUpdateCustomer } from '@/hooks/useCustomers'
import { PhoneTakenError } from '@/lib/customerError'
import { CUSTOMER_FORM_TEXT as T } from '@/lib/customerMessages'
import { customerListPath, customerToInput } from '@/lib/customers'
import type { CustomersLocationState } from '@/types/customer'

const FORM_ID = 'customer-edit-form'

export default function CustomerEditPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const customerQuery = useCustomer(id)
  const customersQuery = useCustomers()
  const updateCustomer = useUpdateCustomer()
  const isPhoneTaken = updateCustomer.error instanceof PhoneTakenError

  const customer = customerQuery.data
  const customers = customersQuery.data
  const isReady = customer !== undefined && customers !== undefined
  // Жагсаалт руу буцахад энэ харилцагч рүү scroll хийж тодруулна.
  const listState = { highlightId: id } satisfies CustomersLocationState

  return (
    <FormPageLayout
      title={T.editTitle}
      backTo={customerListPath}
      backLabel={T.backLabel}
      backState={listState}
      formId={isReady ? FORM_ID : undefined}
      submitLabel={updateCustomer.isPending ? T.submitting : T.submit}
      isSubmitting={updateCustomer.isPending}
    >
      {isReady ? (
        <CustomerForm
          key={customer.id}
          id={FORM_ID}
          className={cardClasses}
          initialValues={customerToInput(customer)}
          markets={customers.map((c) => c.market)}
          phoneError={isPhoneTaken ? T.phoneTaken : undefined}
          onPhoneChange={updateCustomer.reset}
          onSubmit={(input) =>
            updateCustomer.mutate(
              { id, input },
              {
                onSuccess: () => {
                  toast.success(T.updateSuccess)
                  navigate(customerListPath, { state: listState })
                },
              },
            )
          }
        />
      ) : customerQuery.isError || customersQuery.isError ? (
        <StatusMessage tone="error">{T.loadError}</StatusMessage>
      ) : (
        <StatusMessage>{T.loading}</StatusMessage>
      )}

      <AlertDialog
        open={updateCustomer.isError && !isPhoneTaken}
        title={T.errorTitle}
        description={T.error}
        dismissLabel={T.errorDismiss}
        onClose={updateCustomer.reset}
      />
    </FormPageLayout>
  )
}
