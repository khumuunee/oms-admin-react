import { useNavigate, useParams } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { ProductForm } from '@/components/organisms/ProductForm'
import { FormPageLayout } from '@/components/templates/FormPageLayout'
import {
  useAddProductOption,
  useProduct,
  useProductCategories,
  useProductOrigins,
  useUpdateProduct,
} from '@/hooks/useProducts'
import { PRODUCT_FORM_TEXT, PRODUCT_PAGE_TEXT, productToFormValues } from '@/lib/productForm'

const FORM_ID = 'product-edit-form'
const LIST_PATH = '/products'

export default function ProductEditPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data: product, isPending, isError } = useProduct(id)
  const { data: categories = [] } = useProductCategories()
  const { data: origins = [] } = useProductOrigins()
  const updateProduct = useUpdateProduct()
  const addOption = useAddProductOption()

  return (
    <FormPageLayout
      title={PRODUCT_PAGE_TEXT.editTitle}
      backTo={LIST_PATH}
      backLabel={PRODUCT_PAGE_TEXT.backLabel}
      formId={product ? FORM_ID : undefined}
      submitLabel={updateProduct.isPending ? PRODUCT_FORM_TEXT.submittingLabel : PRODUCT_FORM_TEXT.submitLabel}
      isSubmitting={updateProduct.isPending}
    >
      {isPending ? (
        <StatusMessage>{PRODUCT_PAGE_TEXT.loading}</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">{PRODUCT_PAGE_TEXT.loadError}</StatusMessage>
      ) : (
        <>
          {updateProduct.isError && <StatusMessage tone="error">{PRODUCT_PAGE_TEXT.saveError}</StatusMessage>}
          <ProductForm
            key={product.id}
            id={FORM_ID}
            initialValues={productToFormValues(product)}
            categories={categories}
            origins={origins}
            onSubmit={(input) =>
              updateProduct.mutate({ id: product.id, input }, { onSuccess: () => navigate(LIST_PATH) })
            }
            onAddOption={(kind, name) => addOption.mutateAsync({ kind, name })}
            isAddingOption={addOption.isPending}
          />
        </>
      )}
    </FormPageLayout>
  )
}
