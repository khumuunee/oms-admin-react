import { useId, useState } from 'react'
import { ADD_MARKET_DIALOG, CUSTOMER_FIELD_TEXT as T } from '@oms/shared/lib/customers'
import { formatPhone, PHONE_LENGTH, toLocalPhone } from '@oms/shared/lib/phone'
import type { CustomerInput } from '@oms/shared/types/customer'
import { Input } from '../atoms/Input'
import { FieldError } from '../molecules/FieldError'
import { FormField } from '../molecules/FormField'
import { SelectWithAdd } from '../molecules/SelectWithAdd'
import { AddOptionDialog } from './AddOptionDialog'

export interface CustomerFormProps {
  /** `<form id>` — доод "Хадгалах" товч `form={id}`-ээр холбогдоно. */
  id: string
  initialValues: CustomerInput
  /** Одоо бүртгэлтэй захын нэрс */
  markets: string[]
  onSubmit: (input: CustomerInput) => void
  /** Серверээс ирсэн утасны алдаа (ж: давхардсан) */
  phoneError?: string
  /** Утас өөрчлөгдөхөд хуучин алдааг арилгана. */
  onPhoneChange?: () => void
  className?: string
}

/** Зөвхөн зайнаас бүрдсэн утгыг хориглоно. */
const NOT_BLANK = '.*\\S.*'

/** Admin-ы харилцагч нэмэх / засах, buyer-ийн бүртгүүлэх хуудсанд ижил ашиглана. Картын хүрээг дуудагч тал өгнө. */
export function CustomerForm({
  id,
  initialValues,
  markets,
  onSubmit,
  phoneError,
  onPhoneChange,
  className = '',
}: CustomerFormProps) {
  const [values, setValues] = useState(initialValues)
  // Шинээр нэмсэн зах: харилцагчийг хадгалтал зөвхөн энэ формд байна.
  const [addedMarkets, setAddedMarkets] = useState<string[]>([])
  const [isAddingMarket, setIsAddingMarket] = useState(false)
  const fieldId = useId()
  const phoneErrorId = `${fieldId}-phone-error`
  const extraPhoneErrorId = `${fieldId}-extra-phone-error`
  const isSamePhone = values.extraPhone.length === PHONE_LENGTH && values.extraPhone === values.phone

  const setField = (key: keyof CustomerInput, value: string) => setValues((prev) => ({ ...prev, [key]: value }))

  const allMarkets = [...new Set([...markets, initialValues.market, ...addedMarkets])].filter(Boolean)
  const marketOptions = [
    ...(values.market ? [] : [{ value: '', label: T.marketPlaceholder }]),
    ...allMarkets.map((m) => ({ value: m, label: m })),
  ]

  const addMarket = (name: string) => {
    // Том/жижиг үсгээр л ялгаатай зах давхар үүсгэхгүй.
    const existing = allMarkets.find((m) => m.toLowerCase() === name.toLowerCase())
    if (!existing) setAddedMarkets((prev) => [...prev, name])
    setField('market', existing ?? name)
    setIsAddingMarket(false)
  }

  return (
    <>
      <form
        id={id}
        className={`flex flex-col gap-4 ${className}`}
        onSubmit={(e) => {
          e.preventDefault()
          if (isSamePhone) return
          onSubmit({ ...values, stall: values.stall.trim(), contactName: values.contactName.trim() })
        }}
      >
        <FormField label={T.phoneLabel} htmlFor={`${fieldId}-phone`} required>
          <Input
            id={`${fieldId}-phone`}
            type="tel"
            inputMode="numeric"
            autoComplete="off"
            value={formatPhone(values.phone)}
            onChange={(e) => {
              setField('phone', toLocalPhone(e.target.value))
              onPhoneChange?.()
            }}
            placeholder={T.phonePlaceholder}
            pattern="\d{4}-\d{4}"
            title={T.phoneHint}
            aria-invalid={phoneError !== undefined}
            aria-describedby={phoneError ? phoneErrorId : undefined}
            required
          />
          <FieldError id={phoneErrorId}>{phoneError}</FieldError>
        </FormField>

        <FormField label={T.extraPhoneLabel} htmlFor={`${fieldId}-extra-phone`}>
          <Input
            id={`${fieldId}-extra-phone`}
            type="tel"
            inputMode="numeric"
            autoComplete="off"
            value={formatPhone(values.extraPhone)}
            onChange={(e) => setField('extraPhone', toLocalPhone(e.target.value))}
            placeholder={T.phonePlaceholder}
            pattern="\d{4}-\d{4}"
            title={T.phoneHint}
            aria-invalid={isSamePhone}
            aria-describedby={isSamePhone ? extraPhoneErrorId : undefined}
          />
          <FieldError id={extraPhoneErrorId}>{isSamePhone ? T.extraPhoneSame : undefined}</FieldError>
        </FormField>

        <FormField label={T.marketLabel} htmlFor={`${fieldId}-market`} required>
          <SelectWithAdd
            id={`${fieldId}-market`}
            value={values.market}
            options={marketOptions}
            onChange={(v) => setField('market', v)}
            label={T.marketLabel}
            addLabel={T.addMarketLabel}
            onAdd={() => setIsAddingMarket(true)}
            required
          />
        </FormField>

        <FormField label={T.stallLabel} htmlFor={`${fieldId}-stall`} required>
          <Input
            id={`${fieldId}-stall`}
            value={values.stall}
            onChange={(e) => setField('stall', e.target.value)}
            placeholder={T.stallPlaceholder}
            pattern={NOT_BLANK}
            title={T.stallLabel}
            required
          />
        </FormField>

        <FormField label={T.nameLabel} htmlFor={`${fieldId}-name`} required>
          <Input
            id={`${fieldId}-name`}
            value={values.contactName}
            onChange={(e) => setField('contactName', e.target.value)}
            placeholder={T.namePlaceholder}
            pattern={NOT_BLANK}
            title={T.nameLabel}
            required
          />
        </FormField>
      </form>

      <AddOptionDialog
        open={isAddingMarket}
        content={ADD_MARKET_DIALOG}
        onSubmit={addMarket}
        onCancel={() => setIsAddingMarket(false)}
      />
    </>
  )
}
