/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед энэ файлыг бүхэлд нь устгана.
 * Зөвхөн `src/services/productService.ts` эндээс импортлох ёстой.
 */
import type { Product, ProductCategory, ProductOrigin } from '@oms/shared/types/product'
import { delay, hasMockFlag } from '@/services/mock/mockUtils'
import type { ProductInput } from '@/types/product'

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p-001',
    name: 'Хатаасан ааруул 500гр',
    category: 'Хүнс',
    origin: 'Монгол',
    unitsPerBox: 20,
    boxPrice: 180_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-002',
    name: 'Сэлэнгэ рашаан 1.5л',
    category: 'Ундаа ус',
    origin: 'Монгол',
    unitsPerBox: 12,
    boxPrice: 24_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-003',
    name: 'Алтан говь шоколад 200гр',
    category: 'Амттан',
    origin: 'Монгол',
    unitsPerBox: 24,
    boxPrice: 144_000,
    inStock: false,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-004',
    name: 'Ариутгагч шингэн 5л',
    category: 'Гэр ахуй',
    origin: 'Импорт',
    unitsPerBox: 4,
    boxPrice: 68_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-005',
    name: 'Монгол бяслаг 1кг',
    category: 'Хүнс',
    origin: 'Монгол',
    unitsPerBox: 10,
    boxPrice: 220_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-006',
    name: 'Хар талх 600гр',
    category: 'Хүнс',
    origin: 'Монгол',
    unitsPerBox: 12,
    boxPrice: 54_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-007',
    name: 'Чацарганы шүүс 1л',
    category: 'Ундаа ус',
    origin: 'Монгол',
    unitsPerBox: 12,
    boxPrice: 78_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-008',
    name: 'Самартай печенье 250гр',
    category: 'Амттан',
    origin: 'Орос',
    unitsPerBox: 30,
    boxPrice: 105_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
  {
    id: 'p-009',
    name: 'Нойтон салфетка 80ш',
    category: 'Гэр ахуй',
    origin: 'Солонгос',
    unitsPerBox: 24,
    boxPrice: 96_000,
    inStock: true,
    imageUrl: '/images/products/selenge-rashaan.png',
  },
]

export const MOCK_CATEGORIES: ProductCategory[] = ['Хүнс', 'Ундаа ус', 'Амттан', 'Гэр ахуй']

export const MOCK_ORIGINS: ProductOrigin[] = ['Монгол', 'Орос', 'Хятад', 'Солонгос', 'Импорт', 'Бусад']

// --- In-memory "сервер" ---------------------------------------------------

/** `?mock=empty` URL-аар хоосон каталогоос эхэлнэ (empty state шалгах). */
/**
 * URL-ийн `?mock=` тугаар төлөв шалгах:
 *  - `?mock=empty`      — хоосон каталогоос эхэлнэ
 *  - `?mock=save-error` — бараа нэмэх / засах API алдаа буцаана
 *  - `?mock=delete-error` — бараа устгах API алдаа буцаана
 */
const startEmpty = hasMockFlag('empty')

let db: Product[] = startEmpty ? [] : MOCK_PRODUCTS.map((p) => ({ ...p }))
let categoriesDb: ProductCategory[] = [...MOCK_CATEGORIES]
let originsDb: ProductOrigin[] = [...MOCK_ORIGINS]
let nextId = MOCK_PRODUCTS.length + 1

export async function mockFetchProducts(): Promise<Product[]> {
  await delay(200)
  return db.map((p) => ({ ...p }))
}

export async function mockFetchCategories(): Promise<ProductCategory[]> {
  await delay(100)
  return [...categoriesDb]
}

export async function mockUpdateProductStock(id: string, inStock: boolean): Promise<Product> {
  await delay(150)
  const product = db.find((p) => p.id === id)
  if (!product) throw new Error(`Бараа олдсонгүй: ${id}`)
  db = db.map((p) => (p.id === id ? { ...p, inStock } : p))
  return { ...product, inStock }
}

export async function mockDeleteProduct(id: string): Promise<void> {
  await delay(150)
  if (hasMockFlag('delete-error')) throw new Error('Mock: бараа устгахад алдаа')
  if (!db.some((p) => p.id === id)) throw new Error(`Бараа олдсонгүй: ${id}`)
  db = db.filter((p) => p.id !== id)
}

export async function mockFetchProduct(id: string): Promise<Product> {
  await delay(200)
  const product = db.find((p) => p.id === id)
  if (!product) throw new Error(`Бараа олдсонгүй: ${id}`)
  return { ...product }
}

export async function mockCreateProduct(input: ProductInput): Promise<Product> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: бараа нэмэхэд алдаа')
  const product: Product = { ...input, id: `p-${String(nextId++).padStart(3, '0')}` }
  db = [product, ...db]
  return { ...product }
}

export async function mockUpdateProduct(id: string, input: ProductInput): Promise<Product> {
  await delay(250)
  if (hasMockFlag('save-error')) throw new Error('Mock: бараа засахад алдаа')
  if (!db.some((p) => p.id === id)) throw new Error(`Бараа олдсонгүй: ${id}`)
  const product: Product = { ...input, id }
  db = db.map((p) => (p.id === id ? product : p))
  return { ...product }
}

export async function mockFetchOrigins(): Promise<ProductOrigin[]> {
  await delay(100)
  return [...originsDb]
}

export async function mockAddCategory(name: string): Promise<ProductCategory> {
  await delay(150)
  if (!categoriesDb.includes(name)) categoriesDb = [...categoriesDb, name]
  return name
}

export async function mockAddOrigin(name: string): Promise<ProductOrigin> {
  await delay(150)
  if (!originsDb.includes(name)) originsDb = [...originsDb, name]
  return name
}
