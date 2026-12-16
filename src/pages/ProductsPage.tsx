import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/atoms/Button'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { EmptyCatalog } from '@/components/organisms/EmptyCatalog'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { PageHeader } from '@/components/organisms/PageHeader'
import { ProductFilters } from '@/components/organisms/ProductFilters'
import { ProductList } from '@/components/organisms/ProductList'
import { MainLayout } from '@/components/templates/MainLayout'
import { useProductFilters } from '@/hooks/useProductFilters'
import { useDeleteProduct, useProductCategories, useProducts, useToggleProductStock } from '@/hooks/useProducts'
import { STOCK_FILTER_OPTIONS, toCategoryOptions } from '@/lib/productFilters'
import type { Product } from '@/types/product'

const productDetailPath = (id: string) => `/products/${id}`

export default function ProductsPage() {
  const { data: products = [], isPending, isError } = useProducts()
  const { data: categories = [] } = useProductCategories()
  const toggleStock = useToggleProductStock()
  const deleteProduct = useDeleteProduct()
  const { filters, updateFilter, filtered } = useProductFilters(products)
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null)

  const confirmDelete = () => {
    if (pendingDelete) deleteProduct.mutate(pendingDelete.id)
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
            <Button onClick={openAddProduct}>
              <Plus size={16} aria-hidden="true" />
              Бараа нэмэх
            </Button>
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
        title="Бараа устгах"
        description={
          <>
            Та энэ барааг (<span className="font-semibold text-slate-900">{pendingDelete?.name}</span>) устгахдаа
            итгэлтэй байна уу?
          </>
        }
        confirmLabel="Устгах"
        confirmVariant="danger"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </MainLayout>
  )
}
