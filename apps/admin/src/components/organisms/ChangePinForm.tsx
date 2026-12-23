import { useEffect, useRef, useState, type FormEvent } from 'react'
import { KeyRound, LockKeyhole, type LucideIcon } from 'lucide-react'
import { PIN_LENGTH } from '@oms/shared/lib/pin'
import { cardClasses } from '@oms/ui/lib/styles'
import { FieldError } from '@oms/ui/molecules/FieldError'
import { PinInput } from '@oms/ui/molecules/PinInput'
import { NumPad } from '@oms/ui/organisms/NumPad'
import { CHANGE_PIN_TEXT } from '@/lib/authMessages'
import type { ChangePinInput } from '@/types/auth'

interface ChangePinValues extends ChangePinInput {
  confirmPin: string
}

type FieldName = keyof ChangePinValues
type ChangePinErrors = Partial<Record<FieldName, string>>

interface PinSection {
  icon: LucideIcon
  title: string
  description: string
  fields: { name: FieldName; label: string }[]
}

const SECTIONS: PinSection[] = [
  {
    icon: LockKeyhole,
    title: CHANGE_PIN_TEXT.current,
    description: CHANGE_PIN_TEXT.currentHint,
    fields: [{ name: 'currentPin', label: CHANGE_PIN_TEXT.current }],
  },
  {
    icon: KeyRound,
    title: CHANGE_PIN_TEXT.next,
    description: CHANGE_PIN_TEXT.nextHint,
    fields: [
      { name: 'newPin', label: CHANGE_PIN_TEXT.nextLabel },
      { name: 'confirmPin', label: CHANGE_PIN_TEXT.confirm },
    ],
  },
]

const FIELD_ORDER: FieldName[] = ['currentPin', 'newPin', 'confirmPin']

function validate(values: ChangePinValues): ChangePinErrors {
  const errors: ChangePinErrors = {}
  for (const name of FIELD_ORDER) {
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
  const [activeField, setActiveField] = useState<FieldName | null>(null)
  const inputs = useRef<Partial<Record<FieldName, HTMLInputElement | null>>>({})

  const getError = (name: FieldName) => errors[name] ?? (name === 'currentPin' ? serverError : undefined)

  // Numpad-ын ард орсон талбарыг харагдах хэсэг рүү гүйлгэнэ.
  useEffect(() => {
    if (activeField) inputs.current[activeField]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [activeField])

  const change = (name: FieldName, input: string) => {
    if (isSubmitting) return
    const value = input.slice(0, PIN_LENGTH)
    onEdit()
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (value.length !== PIN_LENGTH || values[name].length === PIN_LENGTH) return

    // Бөглөж дуусмагц дараагийн дутуу талбар руу шилжинэ; үлдээгүй бол numpad хаагдана.
    const next = FIELD_ORDER.slice(FIELD_ORDER.indexOf(name) + 1).find(
      (field) => values[field].length !== PIN_LENGTH || getError(field),
    )
    if (next) inputs.current[next]?.focus()
    else inputs.current[name]?.blur()
  }

  const focusField = (name: FieldName) => {
    setActiveField(name)
    // Алдаатай кодыг нэг бүрчлэн арилгуулахгүй, шууд шинээр бичүүлнэ.
    if (getError(name)) setValues((prev) => ({ ...prev, [name]: '' }))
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
    <form id={id} onSubmit={submit} className="mx-auto flex w-full max-w-lg flex-col gap-4">
      {SECTIONS.map(({ icon: Icon, title, description, fields }) => (
        <section key={title} className={`${cardClasses} flex flex-col gap-5`}>
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900">{title}</h2>
              <p className="text-xs text-slate-500">{description}</p>
            </div>
          </div>

          {fields.map(({ name, label }) => {
            const error = getError(name)
            const errorId = `${name}-error`
            return (
              <div key={name} className="flex flex-col items-center gap-2 text-center">
                <label htmlFor={name} className={fields.length > 1 ? 'text-sm font-medium text-slate-700' : 'sr-only'}>
                  {label}
                </label>
                <PinInput
                  id={name}
                  ref={(element) => {
                    inputs.current[name] = element
                  }}
                  value={values[name]}
                  onChange={(value) => change(name, value)}
                  onFocus={() => focusField(name)}
                  onBlur={() => setActiveField(null)}
                  errorId={error ? errorId : undefined}
                  readOnly={isSubmitting}
                />
                <FieldError id={errorId}>{error}</FieldError>
              </div>
            )
          })}
        </section>
      ))}

      {/* Numpad нээлттэй үед доод талбар хүртэл гүйлгэх зай */}
      {activeField && <div aria-hidden="true" className="h-56 shrink-0" />}

      <NumPad
        open={activeField !== null}
        onDigit={(digit) => activeField && change(activeField, values[activeField] + digit)}
        onDelete={() => activeField && change(activeField, values[activeField].slice(0, -1))}
        onClose={() => activeField && inputs.current[activeField]?.blur()}
      />
    </form>
  )
}
