import { useNavigate } from 'react-router-dom'
import { CHANGE_PIN_TEXT } from '@oms/shared/lib/pin'
import { useToast } from '@oms/ui/hooks/useToast'
import { ChangePinForm } from '@oms/ui/organisms/ChangePinForm'
import { FormPageLayout } from '@oms/ui/templates/FormPageLayout'
import { useChangePin } from '@/hooks/useAuth'
import { useBackPath } from '@/hooks/useBackPath'
import { getAuthErrorText } from '@/lib/authMessages'

const FORM_ID = 'change-pin-form'

export default function ChangePinPage() {
  const changePin = useChangePin()
  const backTo = useBackPath()
  const navigate = useNavigate()
  const toast = useToast()

  return (
    <FormPageLayout
      title={CHANGE_PIN_TEXT.title}
      backTo={backTo}
      formId={FORM_ID}
      submitLabel={changePin.isPending ? CHANGE_PIN_TEXT.submitting : CHANGE_PIN_TEXT.submit}
      isSubmitting={changePin.isPending}
    >
      <ChangePinForm
        id={FORM_ID}
        isSubmitting={changePin.isPending}
        serverError={getAuthErrorText(changePin.error)}
        onEdit={changePin.reset}
        onSubmit={(input) =>
          changePin.mutate(input, {
            onSuccess: () => {
              toast.success(CHANGE_PIN_TEXT.success)
              navigate(backTo, { replace: true })
            },
          })
        }
      />
    </FormPageLayout>
  )
}
