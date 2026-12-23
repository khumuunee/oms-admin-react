import { useId, useState } from 'react'
import { formatMNT, formatNumber, toDigits } from '@oms/shared/lib/format'
import type { Option } from '@oms/shared/types/common'
import { Input } from '@oms/ui/atoms/Input'
import { cardClasses } from '@oms/ui/lib/styles'
import { FormField } from '@oms/ui/molecules/FormField'
import { ImagePicker } from '@/components/molecules/ImagePicker'
import { InputWithSuffix } from '@/components/molecules/InputWithSuffix'
import { SelectWithAdd } from '@/components/molecules/SelectWithAdd'
import { SwitchCard } from '@/components/molecules/SwitchCard'
import { AddOptionDialog } from '@/components/organisms/AddOptionDialog'
import { useProductForm } from '@/hooks/useProductForm'
import { readFileAsDataUrl } from '@/lib/file'
import { ADD_OPTION_DIALOG_CONTENT, PRODUCT_FORM_TEXT, formValuesToInput, withCurrentOption } from '@/lib/productForm'
import type { ProductFormValues, ProductInput, ProductOptionKind } from '@/types/product'

export interface ProductFormProps {
  /** `<form id>` — доод "Хадгалах" товч `form={id}`-ээр холбогдоно. */
  id: string
  initialValues: ProductFormValues
  categories: string[]
  origins: string[]
  onSubmit: (input: ProductInput) => void
  /** Шинэ ангилал/улс хадгалаад нэрийг нь буцаана; амжилттай бол автоматаар сонгогдоно. */
  onAddOption: (kind: ProductOptionKind, name: string) => Promise<string>
  isAddingOption?: boolean
  text?: typeof PRODUCT_FORM_TEXT
  className?: string
}

const toOptions = (values: string[]): Option<string>[] => values.map((v) => ({ value: v, label: v }))

export function ProductForm({
  id,
  initialValues,
  categories,
  origins,
  onSubmit,
  onAddOption,
  isAddingOption = false,
  text = PRODUCT_FORM_TEXT,
  className = '',
}: ProductFormProps) {
  const { values, setField, unitPrice } = useProductForm(initialValues)
  const [dialogKind, setDialogKind] = useState<ProductOptionKind | null>(null)
  const fieldId = useId()

  // Шинэ бараанд сонголт хоосон байвал жагсаалтын эхнийхийг авна.
  const category = values.category || categories[0] || ''
  const origin = values.origin || origins[0] || ''
  const categoryOptions = toOptions(withCurrentOption(categories, category))
  const originOptions = toOptions(withCurrentOption(origins, origin))

  const handleAddOption = async (name: string) => {
    if (!dialogKind) return
    const kind = dialogKind
    try {
      const added = await onAddOption(kind, name)
      setField(kind, added)
      setDialogKind(null)
    } catch {
      // Алдаа гарвал цонх нээлттэй үлдэж, хэрэглэгч дахин оролдоно.
    }
  }

  return (
    <>
      <form
        id={id}
        className={`flex flex-col gap-5 ${className}`}
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit(formValuesToInput({ ...values, category, origin }))
        }}
      >
        <ImagePicker
          id={`${fieldId}-image`}
          imageUrl={values.imageUrl}
          alt={values.name}
          onSelect={async (file) => setField('imageUrl', await readFileAsDataUrl(file))}
          emptyLabel={text.imageEmptyLabel}
          emptyHint={text.imageEmptyHint}
          changeLabel={text.imageChangeLabel}
          changeHint={text.imageChangeHint}
        />

        <FormField label={text.nameLabel} htmlFor={`${fieldId}-name`} required>
          <Input
            id={`${fieldId}-name`}
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            placeholder={text.namePlaceholder}
            required
          />
        </FormField>

        <FormField label={text.categoryLabel} htmlFor={`${fieldId}-category`} required>
          <SelectWithAdd
            id={`${fieldId}-category`}
            value={category}
            options={categoryOptions}
            onChange={(v) => setField('category', v)}
            label={text.categoryLabel}
            addLabel={text.addCategoryLabel}
            onAdd={() => setDialogKind('category')}
            required
          />
        </FormField>

        <FormField label={text.originLabel} htmlFor={`${fieldId}-origin`}>
          <SelectWithAdd
            id={`${fieldId}-origin`}
            value={origin}
            options={originOptions}
            onChange={(v) => setField('origin', v)}
            label={text.originLabel}
            addLabel={text.addOriginLabel}
            onAdd={() => setDialogKind('origin')}
          />
        </FormField>

        <section aria-label={text.pricingSectionLabel} className={`${cardClasses} flex flex-col gap-4`}>
          <FormField label={text.boxPriceLabel} htmlFor={`${fieldId}-price`} required>
            <InputWithSuffix
              id={`${fieldId}-price`}
              inputMode="numeric"
              suffix={text.boxPriceSuffix}
              value={values.boxPrice ? formatNumber(Number(values.boxPrice)) : ''}
              onChange={(e) => setField('boxPrice', toDigits(e.target.value))}
              placeholder={text.boxPricePlaceholder}
              required
            />
          </FormField>

          <FormField label={text.unitsLabel} htmlFor={`${fieldId}-units`} required>
            <InputWithSuffix
              id={`${fieldId}-units`}
              inputMode="numeric"
              pattern="[1-9][0-9]*"
              suffix={text.unitsSuffix}
              value={values.unitsPerBox}
              onChange={(e) => setField('unitsPerBox', toDigits(e.target.value))}
              placeholder={text.unitsPlaceholder}
              required
            />
          </FormField>

          <p aria-live="polite" className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 tabular-nums">
            {text.unitPricePrefix}
            {formatMNT(unitPrice)}
          </p>
        </section>

        <SwitchCard
          title={text.stockTitle}
          description={text.stockDescription}
          checked={values.inStock}
          onChange={(v) => setField('inStock', v)}
          onLabel={text.stockOnLabel}
          offLabel={text.stockOffLabel}
        />
      </form>

      <AddOptionDialog
        open={dialogKind !== null}
        content={ADD_OPTION_DIALOG_CONTENT[dialogKind ?? 'category']}
        onSubmit={handleAddOption}
        onCancel={() => setDialogKind(null)}
        isSubmitting={isAddingOption}
      />
    </>
  )
}
