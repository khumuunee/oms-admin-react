import type { AddOptionDialogContent } from '@oms/shared/types/common'
import type { Product } from '@oms/shared/types/product'
import type { ProductFormValues, ProductInput, ProductOptionKind } from '@/types/product'

/** Бараа нэмэх / засах формын шошго, placeholder-ууд. */
export const PRODUCT_FORM_TEXT = {
  imageEmptyLabel: 'Зураг оруулах (1 ш)',
  imageEmptyHint: 'Камер эсвэл галерейгаас сонгоно уу',
  imageChangeLabel: 'Зураг солих',
  imageChangeHint: 'Зураг дээр дарж солих боломжтой',
  nameLabel: 'Барааны нэр',
  namePlaceholder: 'Жишээ нь: Ааруул хатаасан 500гр',
  categoryLabel: 'Барааны ангилал',
  addCategoryLabel: 'Шинэ ангилал нэмэх',
  originLabel: 'Үйлдвэрлэсэн улс',
  addOriginLabel: 'Шинэ улс нэмэх',
  pricingSectionLabel: 'Үнэ ба савлагаа',
  boxPriceLabel: 'Хайрцагны үнэ (₮)',
  boxPricePlaceholder: '180,000',
  boxPriceSuffix: '₮',
  unitsLabel: 'Хайрцаг дахь тоо ширхэг',
  unitsPlaceholder: '20',
  unitsSuffix: 'ш',
  unitPricePrefix: '1 ширхэгийн үнэ: ~',
  stockTitle: 'Үлдэгдэлтэй эсэх',
  stockDescription: 'Борлуулалтад бэлэн байгаа эсэх',
  stockOnLabel: 'Бэлэн',
  stockOffLabel: 'Дууссан',
  submitLabel: 'Хадгалах',
  submittingLabel: 'Хадгалж байна...',
} as const

export const PRODUCT_PAGE_TEXT = {
  createTitle: 'Бараа нэмэх',
  editTitle: 'Барааны дэлгэрэнгүй',
  backLabel: 'Буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Барааны мэдээлэл ачаалахад алдаа гарлаа.',
  createSuccess: 'Бараа амжилттай нэмэгдлээ',
  updateSuccess: 'Бараа амжилттай засагдлаа',
  saveErrorTitle: 'Хадгалж чадсангүй',
  createError: 'Бараа нэмэхэд алдаа гарлаа. Мэдээллээ шалгаад дахин оролдоно уу.',
  updateError: 'Барааг засахад алдаа гарлаа. Мэдээллээ шалгаад дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const ADD_OPTION_DIALOG_CONTENT: Record<ProductOptionKind, AddOptionDialogContent> = {
  category: {
    title: 'Шинэ ангилал нэмэх',
    description: 'Барааны ангиллын нэрээ оруулна уу',
    fieldLabel: 'Ангиллын нэр',
    placeholder: 'Жишээ нь: Сүүн бүтээгдэхүүн',
    submitLabel: 'Нэмэх',
    cancelLabel: 'Болих',
  },
  origin: {
    title: 'Шинэ улс нэмэх',
    description: 'Үйлдвэрлэсэн улсын нэрээ оруулна уу',
    fieldLabel: 'Улсын нэр',
    placeholder: 'Жишээ нь: Япон',
    submitLabel: 'Нэмэх',
    cancelLabel: 'Болих',
  },
}

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  name: '',
  category: '',
  origin: '',
  boxPrice: '',
  unitsPerBox: '',
  inStock: true,
  imageUrl: '',
}

export function productToFormValues(product: Product): ProductFormValues {
  return {
    name: product.name,
    category: product.category,
    origin: product.origin,
    boxPrice: String(product.boxPrice),
    unitsPerBox: String(product.unitsPerBox),
    inStock: product.inStock,
    imageUrl: product.imageUrl,
  }
}

export function formValuesToInput(values: ProductFormValues): ProductInput {
  return {
    name: values.name.trim(),
    category: values.category,
    origin: values.origin,
    boxPrice: Number(values.boxPrice) || 0,
    unitsPerBox: Number(values.unitsPerBox) || 0,
    inStock: values.inStock,
    imageUrl: values.imageUrl,
  }
}

/** Сонгогдсон утга жагсаалтад байхгүй бол (ж: хуучин бараа) нэмж харуулна. */
export function withCurrentOption(options: string[], current: string): string[] {
  return current && !options.includes(current) ? [...options, current] : options
}
