import { useState } from 'react'
import { calcUnitPrice } from '@oms/shared/lib/products'
import type { ProductFormValues } from '@/types/product'

/** Бараа нэмэх / засах формын local төлөв. */
export function useProductForm(initial: ProductFormValues) {
  const [values, setValues] = useState<ProductFormValues>(initial)

  const setField = <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }))

  const unitPrice = calcUnitPrice(Number(values.boxPrice) || 0, Number(values.unitsPerBox) || 0)

  return { values, setField, unitPrice }
}
