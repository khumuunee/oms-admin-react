import type { Product, ProductCategory } from '@oms/shared/types/product'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
import { mockFetchCategories, mockFetchProducts } from '@/services/mock/products.mock'

export function getProducts(): Promise<Product[]> {
  return mockFetchProducts() // → GET /products
}

export function getProductCategories(): Promise<ProductCategory[]> {
  return mockFetchCategories() // → GET /products/categories
}
