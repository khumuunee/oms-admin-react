import { useId } from 'react'
import { Input } from '@oms/ui/atoms/Input'
import { cardClasses } from '@oms/ui/lib/styles'
import { ChoiceButtons } from '@oms/ui/molecules/ChoiceButtons'
import { FormField } from '@oms/ui/molecules/FormField'
import { CART_DETAILS_TEXT, PAYMENT_CHOICES } from '@/lib/cartMessages'
import type { BuyerPaymentChoice } from '@/types/order'

export interface CartDetailsSectionProps {
  payment: BuyerPaymentChoice
  onPaymentChange: (payment: BuyerPaymentChoice) => void
  note: string
  onNoteChange: (note: string) => void
}

/** Төлбөрийн нөхцөл ба хүргэлтийн тэмдэглэл. */
export function CartDetailsSection({ payment, onPaymentChange, note, onNoteChange }: CartDetailsSectionProps) {
  const noteId = useId()

  return (
    <section aria-label={CART_DETAILS_TEXT.sectionLabel} className={`${cardClasses} flex flex-col gap-3`}>
      <div className="flex flex-col gap-1">
        <h2 className="text-base leading-[22px] font-semibold text-slate-900">{CART_DETAILS_TEXT.payment}</h2>
        <ChoiceButtons value={payment} options={PAYMENT_CHOICES} onChange={onPaymentChange} label={CART_DETAILS_TEXT.payment} />
      </div>
      <FormField label={CART_DETAILS_TEXT.note} htmlFor={noteId} compact>
        <Input
          id={noteId}
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder={CART_DETAILS_TEXT.notePlaceholder}
          tone="muted"
        />
      </FormField>
    </section>
  )
}
