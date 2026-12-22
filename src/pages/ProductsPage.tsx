import { useMemo, useState } from 'react'
import { PackagePlus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { EmptyCatalog } from '@/components/organisms/EmptyCatalog'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { PageHeader } from '@/components/organisms/PageHeader'
import { ProductFilters } from '@/components/organisms/ProductFilters'
import { ProductList } from '@/components/organisms/ProductList'
import { MainLayout } from '@/components/templates/MainLayout'
import { useProductFilters } from '@/hooks/useProductFilters'
import { useToast } from '@/hooks/useToast'
import { useDeleteProduct, useProductCategories, useProducts, useToggleProductStock } from '@/hooks/useProducts'
import { PRODUCT_DELETE_TEXT } from '@/lib/productMessages'
import { STOCK_FILTER_OPTIONS, toCategoryOptions } from '@/lib/productFilters'
import { iconButtonClasses } from '@/lib/styles'
import type { Product } from '@/types/product'

const productDetailPath = (id: string) => `/products/${id}`

export default function ProductsPage() {
  const { data: products = [], isPending, isError } = useProducts()
  const { data: categories = [] } = useProductCategories()
  const toggleStock = useToggleProductStock()
  const deleteProduct = useDeleteProduct()
  const { filters, updateFilter, filtered } = useProductFilters(products)
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null)

  const toast = useToast()

  // Жагсаалтаас шууд алга болно (optimistic); toast нь API хариу ирсний дараа гарна.
  const confirmDelete = () => {
    // mutateAsync: дараалан хэд хэдэн бараа устгахад тус бүрд toast гарна (mutate-ийн callback зөвхөн сүүлийнхэд ажилладаг).
    if (pendingDelete) {
      deleteProduct
        .mutateAsync(pendingDelete.id)
        .then(() => toast.success(PRODUCT_DELETE_TEXT.success))
        .catch(() => toast.error(PRODUCT_DELETE_TEXT.error))
    }
    setPendingDelete(null)
  }

  const categoryOptions = useMemo(() => toCategoryOptions(categories), [categories])

  const navigate = useNavigate()
  const openAddProduct = () => navigate('/products/new')

  return (
    <MainLayout
      header={
        <PageHeader
          title="Бараа бүртгэл"
          badge={`${products.length} бараа`}
          action={
            <Link
              to="/products/new"
              aria-label="Бараа нэмэх"
              title="Бараа нэмэх"
              className={iconButtonClasses('primary', 'lg')}
            >
              <PackagePlus size={22} aria-hidden="true" />
            </Link>
          }
        />
      }
    >
      <ProductFilters
        filters={filters}
        onChange={updateFilter}
        categoryOptions={categoryOptions}
        stockOptions={STOCK_FILTER_OPTIONS}
      />

      {isPending ? (
        <StatusMessage>Ачаалж байна...</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">Бараа ачаалахад алдаа гарлаа.</StatusMessage>
      ) : (
        <ProductList
          products={filtered}
          getDetailPath={(p) => productDetailPath(p.id)}
          onToggleStock={(id, inStock) => toggleStock.mutate({ id, inStock })}
          onDelete={setPendingDelete}
          emptyState={products.length === 0 ? <EmptyCatalog onAdd={openAddProduct} /> : undefined}
        />
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title={PRODUCT_DELETE_TEXT.title}
        description={
          <>
            {PRODUCT_DELETE_TEXT.questionBefore}
            <span className="font-semibold text-slate-900">{pendingDelete?.name}</span>
            {PRODUCT_DELETE_TEXT.questionAfter}
          </>
        }
        confirmLabel={PRODUCT_DELETE_TEXT.confirmLabel}
        cancelLabel={PRODUCT_DELETE_TEXT.cancelLabel}
        confirmVariant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </MainLayout>
  )
}
