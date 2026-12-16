const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** 180000 → "180,000₮" */
export function formatMNT(amount: number): string {
  return `${numberFormatter.format(amount)}₮`
}

/** 180000 → "180,000" (₮ тэмдэггүй, input-д харуулах) */
export function formatNumber(amount: number): string {
  return numberFormatter.format(amount)
}

/** "180,000₮" → "180000" — зөвхөн цифр үлдээнэ. */
export function toDigits(value: string): string {
  return value.replace(/\D/g, '')
}
