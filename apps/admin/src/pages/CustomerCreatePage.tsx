import { useNavigate } from 'react-router-dom'
import { EMPTY_CUSTOMER_INPUT } from '@oms/shared/lib/customers'
import { useToast } from '@oms/ui/hooks/useToast'
import { cardClasses } from '@oms/ui/lib/styles'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { CustomerForm } from '@oms/ui/organisms/CustomerForm'
import { FormPageLayout } from '@/components/templates/FormPageLayout'
import { useCreateCustomer, useCustomers } from '@/hooks/useCustomers'
import { PhoneTakenError } from '@/lib/customerError'
import { CUSTOMER_FORM_TEXT as T } from '@/lib/customerMessages'
import { customerListPath } from '@/lib/customers'
import type { CustomersLocationState } from '@/types/customer'

const FORM_ID = 'customer-create-form'

export default function CustomerCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { data: customers, isPending } = useCustomers()
  const createCustomer = useCreateCustomer()
  const isPhoneTaken = createCustomer.error instanceof PhoneTakenError

  return (
    <FormPageLayout
      title={T.createTitle}
      backTo={customerListPath}
      backLabel={T.backLabel}
      formId={customers ? FORM_ID : undefined}
      submitLabel={createCustomer.isPending ? T.submitting : T.submit}
      isSubmitting={createCustomer.isPending}
    >
      {customers ? (
        <CustomerForm
          id={FORM_ID}
          className={cardClasses}
          initialValues={EMPTY_CUSTOMER_INPUT}
          markets={customers.map((c) => c.market)}
          phoneError={isPhoneTaken ? T.phoneTaken : undefined}
          onPhoneChange={createCustomer.reset}
          onSubmit={(input) =>
            createCustomer.mutate(input, {
              onSuccess: ({ id }) => {
                toast.success(T.createSuccess)
                navigate(customerListPath, { state: { highlightId: id } satisfies CustomersLocationState })
              },
            })
          }
        />
      ) : isPending ? (
        <StatusMessage>{T.loading}</StatusMessage>
      ) : (
        <StatusMessage tone="error">{T.loadError}</StatusMessage>
      )}

      <AlertDialog
        open={createCustomer.isError && !isPhoneTaken}
        title={T.errorTitle}
        description={T.error}
        dismissLabel={T.errorDismiss}
        onClose={createCustomer.reset}
      />
    </FormPageLayout>
  )
}
