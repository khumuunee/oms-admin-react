import { useNavigate, useParams } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { AlertDialog } from '@/components/organisms/AlertDialog'
import { ProductForm } from '@/components/organisms/ProductForm'
import { FormPageLayout } from '@/components/templates/FormPageLayout'
import {
  useAddProductOption,
  useProduct,
  useProductCategories,
  useProductOrigins,
  useUpdateProduct,
} from '@/hooks/useProducts'
import { useToast } from '@/hooks/useToast'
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
  const toast = useToast()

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
        <ProductForm
          key={product.id}
          id={FORM_ID}
          initialValues={productToFormValues(product)}
          categories={categories}
          origins={origins}
          onSubmit={(input) =>
            // API амжилттай дууссаны дараа л toast + жагсаалт руу шилжинэ; алдаа гарвал энэ хуудсандаа үлдэнэ.
            updateProduct.mutate(
              { id: product.id, input },
              {
                onSuccess: () => {
                  toast.success(PRODUCT_PAGE_TEXT.updateSuccess)
                  navigate(LIST_PATH)
                },
              },
            )
          }
          onAddOption={(kind, name) => addOption.mutateAsync({ kind, name })}
          isAddingOption={addOption.isPending}
        />
      )}

      <AlertDialog
        open={updateProduct.isError}
        title={PRODUCT_PAGE_TEXT.saveErrorTitle}
        description={PRODUCT_PAGE_TEXT.updateError}
        dismissLabel={PRODUCT_PAGE_TEXT.errorDismiss}
        onClose={updateProduct.reset}
      />
    </FormPageLayout>
  )
}
