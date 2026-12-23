import { useMemo } from 'react'
import { toCategoryOptions } from '@oms/shared/lib/products'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { PageHeader } from '@/components/organisms/PageHeader'
import { ProductFilters } from '@/components/organisms/ProductFilters'
import { ProductList } from '@/components/organisms/ProductList'
import { MainLayout } from '@/components/templates/MainLayout'
import { useCart } from '@/hooks/useCart'
import { useProductFilters } from '@/hooks/useProductFilters'
import { useProductCategories, useProducts } from '@/hooks/useProducts'
import { EMPTY_FILTERED_PRODUCTS, EMPTY_PRODUCTS, PRODUCT_PAGE_TEXT } from '@/lib/productMessages'

export default function ProductsPage() {
  const { data: products = [], isPending, isError } = useProducts()
  const { data: categories = [] } = useProductCategories()
  const { filters, updateFilter, filtered } = useProductFilters(products)
  const cart = useCart()

  const categoryOptions = useMemo(() => toCategoryOptions(categories), [categories])

  return (
    <MainLayout
      header={<PageHeader title={PRODUCT_PAGE_TEXT.title} badge={`${filtered.length} ${PRODUCT_PAGE_TEXT.countSuffix}`} />}
    >
      <ProductFilters filters={filters} onChange={updateFilter} categoryOptions={categoryOptions} />

      {isPending ? (
        <StatusMessage>{PRODUCT_PAGE_TEXT.loading}</StatusMessage>
      ) : isError ? (
        <StatusMessage tone="error">{PRODUCT_PAGE_TEXT.loadError}</StatusMessage>
      ) : (
        <ProductList
          products={filtered}
          getQuantity={cart.getQuantity}
          onAdd={cart.addItem}
          onQuantityChange={cart.setQuantity}
          onRemove={(id) => cart.removeItems([id])}
          empty={products.length === 0 ? EMPTY_PRODUCTS : EMPTY_FILTERED_PRODUCTS}
        />
      )}
    </MainLayout>
  )
}
