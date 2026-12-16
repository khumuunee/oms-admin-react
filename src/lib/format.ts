const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** 180000 → "180,000₮" */
export function formatMNT(amount: number): string {
  return `${numberFormatter.format(amount)}₮`
}
