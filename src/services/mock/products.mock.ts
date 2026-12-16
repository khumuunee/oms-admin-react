/**
 * ТҮР MOCK ӨГӨГДӨЛ — BE (Hono API) холбогдох үед энэ файлыг бүхэлд нь устгана.
 * Зөвхөн `src/services/productService.ts` эндээс импортлох ёстой.
 */
import type { Product, ProductCategory, ProductInput, ProductOrigin } from '@/types/product'

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p-001',
    name: 'Хатаасан ааруул 500гр',
    category: 'Хүнс',
    origin: 'Монгол',
    unitsPerBox: 20,
    boxPrice: 180_000,
    inStock: true,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBDCcrcXairQKAyWqOY2QWVJU1Kqdk0qWCjmCB0nwXpwGYiJ05FkI-PiPrk6j58eBprgZAOEcOIeAqiGcYwzqDRfl5-vsM1SeE3N3nh4QETvspqpyEwmWeyi7_dm5JLfccD1qBS3-CCEh-Vk1L8EbNugRjYOjagmobzL6OkoQniIrL52Dvrn-wNzrjdsBs137eKEfF-XhjwHpFR6KjGgKOh_BlBRphKZzTis4S3D8ZHIlK_eg',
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
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBQb6ao1lsQRFagZvxQc45qat7bZKhdqIM5GJKN1SfzpmtgNUCSHIYgsVih3CVw43xgH_dDS2cClfS59brhScdcaGwsJFUWxbtjaZkt4R6ztUfy6Nuyw9Rfa3TeBBNl29K_ceiUtgZwiF1lW-B4gmXnU54fga4f862q1ju7IQE1faa2q3BWh0DIJpzF_Qr-wmmVu-Tk7GmwPt6vpFEzY7KE6CWYH1v5pCetwyQMZFfxGxFccdxsqZHf',
  },
  {
    id: 'p-004',
    name: 'Ариутгагч шингэн 5л',
    category: 'Гэр ахуй',
    origin: 'Импорт',
    unitsPerBox: 4,
    boxPrice: 68_000,
    inStock: true,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBY5_c0VS8krUfv7XYEBaC1ybOxUxbv8eW9j6vr2FNOzpmysj5lcRhuNg2jlU2d3lLx4a8KqGZn6wyBbSXREieWGvSsmVasqVvpXp01osn15tBOc_cJjfZxIPT8SMMJPBbBOFmxlusnRi7vWAVO5KPRr0qO7K7ShfcQCowEskZ7ght6rr_KjtDSlwmbIx_weUznQ3iQaKj5PCWnBkmUco4yFxLvCJTVm2xO5C71eXbhokX1vacnf5M',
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
const hasMockFlag = (flag: string) =>
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).getAll('mock').includes(flag)

const startEmpty = hasMockFlag('empty')

let db: Product[] = startEmpty ? [] : MOCK_PRODUCTS.map((p) => ({ ...p }))
let categoriesDb: ProductCategory[] = [...MOCK_CATEGORIES]
let originsDb: ProductOrigin[] = [...MOCK_ORIGINS]
let nextId = MOCK_PRODUCTS.length + 1

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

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
