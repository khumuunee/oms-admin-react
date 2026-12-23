import type { Product } from '@oms/shared/types/product'
// TODO(BE): Hono API холбогдмогц mock импортыг fetch дуудлагаар солино.
import { mockFetchProducts } from '@/services/mock/products.mock'

export function getProducts(): Promise<Product[]> {
  return mockFetchProducts() // → GET /products
}
