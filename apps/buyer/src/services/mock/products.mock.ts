/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед энэ файлыг бүхэлд нь устгана.
 *  - `?mock=empty`      — хоосон каталог
 *  - `?mock=load-error` — ачаалах API алдаа буцаана
 */
import type { Product, ProductCategory } from '@oms/shared/types/product'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'

const imageUrl = '/images/products/selenge-rashaan.png'

// Admin-ы mock каталогтой ижил.
const MOCK_PRODUCTS: Product[] = [
  { id: 'p-001', name: 'Хатаасан ааруул 500гр', category: 'Хүнс', origin: 'Монгол', unitsPerBox: 20, boxPrice: 180_000, inStock: true, imageUrl },
  { id: 'p-002', name: 'Сэлэнгэ рашаан 1.5л', category: 'Ундаа ус', origin: 'Монгол', unitsPerBox: 12, boxPrice: 24_000, inStock: true, imageUrl },
  { id: 'p-003', name: 'Алтан говь шоколад 200гр', category: 'Амттан', origin: 'Монгол', unitsPerBox: 24, boxPrice: 144_000, inStock: false, imageUrl },
  { id: 'p-004', name: 'Ариутгагч шингэн 5л', category: 'Гэр ахуй', origin: 'Импорт', unitsPerBox: 4, boxPrice: 68_000, inStock: true, imageUrl },
]

export async function mockFetchProducts(): Promise<Product[]> {
  await delay(200)
  if (hasMockFlag('load-error')) throw new Error('Mock: бараа ачаалахад алдаа')
  return hasMockFlag('empty') ? [] : MOCK_PRODUCTS.map((p) => ({ ...p }))
}

export async function mockFetchCategories(): Promise<ProductCategory[]> {
  await delay(100)
  return [...new Set(MOCK_PRODUCTS.map((p) => p.category))]
}
