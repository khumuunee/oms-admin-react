import { useMemo } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { StatusMessage } from '@/components/molecules/StatusMessage'
import { PageHeader } from '@/components/organisms/PageHeader'
import { ProductFilters } from '@/components/organisms/ProductFilters'
import { ProductList } from '@/components/organisms/ProductList'
import { MainLayout } from '@/components/templates/MainLayout'
import { useProductFilters } from '@/hooks/useProductFilters'
import { useProductCategories, useProducts, useToggleProductStock } from '@/hooks/useProducts'
import { STOCK_FILTER_OPTIONS, toCategoryOptions } from '@/lib/productFilters'

const productDetailPath = (id: string) => `/products/${id}`

export default function ProductsPage() {
  const { data: products = [], isPending, isError } = useProducts()
  const { data: categories = [] } = useProductCategories()
  const toggleStock = useToggleProductStock()
  const { filters, updateFilter, filtered } = useProductFilters(products)

  const categoryOptions = useMemo(() => toCategoryOptions(categories), [categories])

  return (
    <MainLayout
      header={
        <PageHeader
          title="Бараа бүртгэл"
          badge={`${products.length} бараа`}
          action={
            <Button>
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
        />
      )}
    </MainLayout>
  )
}
