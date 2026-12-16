import type { Product, ProductCategory } from '@/types/product'
// TODO(BE): Hono API холбогдмогц доорх mock импортыг устгаад fetch дуудлагаар солино.
import {
  mockDeleteProduct,
  mockFetchCategories,
  mockFetchProducts,
  mockUpdateProductStock,
} from '@/services/mock/products.mock'

export function getProducts(): Promise<Product[]> {
  return mockFetchProducts() // → GET /products
}

export function getProductCategories(): Promise<ProductCategory[]> {
  return mockFetchCategories() // → GET /products/categories
}

export function updateProductStock(id: string, inStock: boolean): Promise<Product> {
  return mockUpdateProductStock(id, inStock) // → PATCH /products/:id { inStock }
}

export function deleteProduct(id: string): Promise<void> {
  return mockDeleteProduct(id) // → DELETE /products/:id
}
