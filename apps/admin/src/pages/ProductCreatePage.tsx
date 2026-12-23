import { useNavigate } from 'react-router-dom'
import { useToast } from '@oms/ui/hooks/useToast'
import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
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
  const toast = useToast()

  return (
    <FormPageLayout
      title={PRODUCT_PAGE_TEXT.createTitle}
      backTo={LIST_PATH}
      backLabel={PRODUCT_PAGE_TEXT.backLabel}
      formId={FORM_ID}
      submitLabel={createProduct.isPending ? PRODUCT_FORM_TEXT.submittingLabel : PRODUCT_FORM_TEXT.submitLabel}
      isSubmitting={createProduct.isPending}
    >
      <ProductForm
        id={FORM_ID}
        initialValues={EMPTY_PRODUCT_FORM}
        categories={categories}
        origins={origins}
        onSubmit={(input) =>
          // API амжилттай дууссаны дараа л toast + жагсаалт руу шилжинэ; алдаа гарвал энэ хуудсандаа үлдэнэ.
          createProduct.mutate(input, {
            onSuccess: () => {
              toast.success(PRODUCT_PAGE_TEXT.createSuccess)
              navigate(LIST_PATH)
            },
          })
        }
        onAddOption={(kind, name) => addOption.mutateAsync({ kind, name })}
        isAddingOption={addOption.isPending}
      />

      <AlertDialog
        open={createProduct.isError}
        title={PRODUCT_PAGE_TEXT.saveErrorTitle}
        description={PRODUCT_PAGE_TEXT.createError}
        dismissLabel={PRODUCT_PAGE_TEXT.errorDismiss}
        onClose={createProduct.reset}
      />
    </FormPageLayout>
  )
}
