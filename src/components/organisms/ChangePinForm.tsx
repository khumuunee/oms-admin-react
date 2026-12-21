import { useState, type FormEvent } from 'react'
import { FieldError } from '@/components/molecules/FieldError'
import { FormField } from '@/components/molecules/FormField'
import { PinInput } from '@/components/molecules/PinInput'
import { CHANGE_PIN_TEXT } from '@/lib/authMessages'
import { PIN_LENGTH } from '@/lib/pin'
import { cardClasses } from '@/lib/styles'
import type { ChangePinInput } from '@/types/auth'

interface ChangePinValues extends ChangePinInput {
  confirmPin: string
}

type ChangePinErrors = Partial<Record<keyof ChangePinValues, string>>

const FIELDS: { name: keyof ChangePinValues; label: string }[] = [
  { name: 'currentPin', label: CHANGE_PIN_TEXT.current },
  { name: 'newPin', label: CHANGE_PIN_TEXT.next },
  { name: 'confirmPin', label: CHANGE_PIN_TEXT.confirm },
]

function validate(values: ChangePinValues): ChangePinErrors {
  const errors: ChangePinErrors = {}
  for (const { name } of FIELDS) {
    if (values[name].length !== PIN_LENGTH) errors[name] = CHANGE_PIN_TEXT.incomplete
  }
  if (!errors.newPin && values.newPin === values.currentPin) errors.newPin = CHANGE_PIN_TEXT.same
  if (!errors.confirmPin && values.confirmPin !== values.newPin) errors.confirmPin = CHANGE_PIN_TEXT.mismatch
  return errors
}

export interface ChangePinFormProps {
  id: string
  isSubmitting: boolean
  /** Серверээс ирсэн алдаа — одоогийн PIN-ий доор харагдана. */
  serverError?: string
  onEdit: () => void
  onSubmit: (input: ChangePinInput) => void
}

export function ChangePinForm({ id, isSubmitting, serverError, onEdit, onSubmit }: ChangePinFormProps) {
  const [values, setValues] = useState<ChangePinValues>({ currentPin: '', newPin: '', confirmPin: '' })
  const [errors, setErrors] = useState<ChangePinErrors>({})

  const change = (name: keyof ChangePinValues, value: string) => {
    onEdit()
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    onSubmit({ currentPin: values.currentPin, newPin: values.newPin })
  }

  return (
    <form id={id} onSubmit={submit} className={`${cardClasses} flex flex-col gap-6`}>
      {FIELDS.map(({ name, label }) => {
        const error = errors[name] ?? (name === 'currentPin' ? serverError : undefined)
        const errorId = `${name}-error`
        return (
          <FormField key={name} label={label} htmlFor={name} className="items-center text-center">
            <PinInput
              id={name}
              value={values[name]}
              onChange={(value) => change(name, value)}
              errorId={error ? errorId : undefined}
              readOnly={isSubmitting}
            />
            <FieldError id={errorId}>{error}</FieldError>
          </FormField>
        )
      })}
    </form>
  )
}
