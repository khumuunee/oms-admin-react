import type { Product, ProductCategory, ProductOrigin } from '@oms/shared/types/product'
import {
  mockAddCategory,
  mockAddOrigin,
  mockCreateProduct,
  mockDeleteProduct,
  mockFetchCategories,
  mockFetchOrigins,
  mockFetchProduct,
  mockFetchProducts,
  mockUpdateProduct,
  mockUpdateProductStock,
} from '@/services/mock/products.mock'
import type { ProductInput } from '@/types/product'
// TODO(BE): Hono API холбогдмогц доорх mock импортыг устгаад fetch дуудлагаар солино.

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

export function getProduct(id: string): Promise<Product> {
  return mockFetchProduct(id) // → GET /products/:id
}

export function createProduct(input: ProductInput): Promise<Product> {
  return mockCreateProduct(input) // → POST /products
}

export function updateProduct(id: string, input: ProductInput): Promise<Product> {
  return mockUpdateProduct(id, input) // → PUT /products/:id
}

export function getProductOrigins(): Promise<ProductOrigin[]> {
  return mockFetchOrigins() // → GET /products/origins
}

export function addProductCategory(name: string): Promise<ProductCategory> {
  return mockAddCategory(name) // → POST /products/categories { name }
}

export function addProductOrigin(name: string): Promise<ProductOrigin> {
  return mockAddOrigin(name) // → POST /products/origins { name }
}
