import { useNavigate } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { ProductForm } from '@/components/organisms/ProductForm'
import { FormPageLayout } from '@/components/templates/FormPageLayout'
import { useAddProductOption, useCreateProduct, useProductCategories, useProductOrigins } from '@/hooks/useProducts'
import { EMPTY_PRODUCT_FORM, PRODUCT_FORM_TEXT, PRODUCT_PAGE_TEXT } from '@/lib/productForm'

const FORM_ID = 'product-create-form'
const LIST_PATH = '/products'

export default function ProductCreatePage() {
  const navigate = useNavigate()
  const { data: categories = [] } = useProductCategories()
  const { data: origins = [] } = useProductOrigins()
  const createProduct = useCreateProduct()
  const addOption = useAddProductOption()

  return (
    <FormPageLayout
      title={PRODUCT_PAGE_TEXT.createTitle}
      backTo={LIST_PATH}
      backLabel={PRODUCT_PAGE_TEXT.backLabel}
      formId={FORM_ID}
      submitLabel={createProduct.isPending ? PRODUCT_FORM_TEXT.submittingLabel : PRODUCT_FORM_TEXT.submitLabel}
      isSubmitting={createProduct.isPending}
    >
      {createProduct.isError && <StatusMessage tone="error">{PRODUCT_PAGE_TEXT.saveError}</StatusMessage>}
      <ProductForm
        id={FORM_ID}
        initialValues={EMPTY_PRODUCT_FORM}
        categories={categories}
        origins={origins}
        onSubmit={(input) => createProduct.mutate(input, { onSuccess: () => navigate(LIST_PATH) })}
        onAddOption={(kind, name) => addOption.mutateAsync({ kind, name })}
        isAddingOption={addOption.isPending}
      />
    </FormPageLayout>
  )
}
