import { useId } from 'react'
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { FieldError } from '@/components/molecules/FieldError'
import { FormField } from '@/components/molecules/FormField'
import { SearchableSelect } from '@/components/molecules/SearchableSelect'
import { SelectField } from '@/components/molecules/SelectField'
import { REPORT_STATUS_OPTIONS } from '@/lib/orderReport'
import { ORDER_REPORT_FILTER_TEXT as T } from '@/lib/reportMessages'
import { cardClasses } from '@/lib/styles'
import type { Option } from '@/types/common'
import type { OrderReportFilterState } from '@/types/report'

export interface OrderReportFiltersProps {
  filters: OrderReportFilterState
  onChange: <K extends keyof OrderReportFilterState>(key: K, value: OrderReportFilterState[K]) => void
  onSearch: () => void
  onReset: () => void
  marketOptions: Option<string>[]
  customerOptions: Option<string>[]
  productOptions: Option<string>[]
  dateError?: string
  className?: string
}

/** mobile: 2 багана (лангуу, бараа бүтэн өргөн) · md+: 4 багана */
export function OrderReportFilters({
  filters,
  onChange,
  onSearch,
  onReset,
  marketOptions,
  customerOptions,
  productOptions,
  dateError,
  className = '',
}: OrderReportFiltersProps) {
  const id = useId()
  const errorId = `${id}-date-error`
  const dateProps = {
    type: 'date',
    tone: 'muted',
    required: true,
    'aria-invalid': !!dateError,
    'aria-describedby': dateError ? errorId : undefined,
  } as const

  return (
    <form
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={(e) => {
        e.preventDefault()
        onSearch()
      }}
      className={`${cardClasses} flex flex-col gap-3 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id={`${id}-title`} className="flex items-center gap-2 font-headline text-base font-bold text-slate-900">
          <SlidersHorizontal size={18} aria-hidden="true" className="text-blue-600" />
          {T.title}
        </h2>
        <Button variant="secondary" size="sm" className="min-h-8" onClick={onReset}>
          <RotateCcw size={14} aria-hidden="true" />
          {T.reset}
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-x-2 gap-y-3 md:grid-cols-4">
        <FormField compact label={T.dateFrom} htmlFor={`${id}-from`} className="min-w-0">
          <Input {...dateProps} id={`${id}-from`} value={filters.dateFrom} onChange={(e) => onChange('dateFrom', e.target.value)} />
        </FormField>
        <FormField compact label={T.dateTo} htmlFor={`${id}-to`} className="min-w-0">
          <Input {...dateProps} id={`${id}-to`} value={filters.dateTo} onChange={(e) => onChange('dateTo', e.target.value)} />
        </FormField>
        {dateError && (
          <div className="col-span-full md:order-last">
            <FieldError id={errorId}>{dateError}</FieldError>
          </div>
        )}
        <FormField compact label={T.market} htmlFor={`${id}-market`} className="min-w-0">
          <SelectField
            id={`${id}-market`}
            label={T.market}
            tone="muted"
            value={filters.market}
            options={marketOptions}
            onChange={(v) => onChange('market', v)}
          />
        </FormField>
        <FormField compact label={T.status} htmlFor={`${id}-status`} className="min-w-0">
          <SelectField
            id={`${id}-status`}
            label={T.status}
            tone="muted"
            value={filters.status}
            options={REPORT_STATUS_OPTIONS}
            onChange={(v) => onChange('status', v)}
          />
        </FormField>
        <FormField compact label={T.customer} htmlFor={`${id}-customer`} className="col-span-2 min-w-0">
          <SearchableSelect
            id={`${id}-customer`}
            label={T.customer}
            searchPlaceholder={T.customerSearch}
            emptyText={T.customerEmpty}
            tone="muted"
            value={filters.customerId}
            options={customerOptions}
            onChange={(v) => onChange('customerId', v)}
          />
        </FormField>
        <FormField compact label={T.product} htmlFor={`${id}-product`} className="col-span-2 min-w-0">
          <SearchableSelect
            id={`${id}-product`}
            label={T.product}
            searchPlaceholder={T.productSearch}
            emptyText={T.productEmpty}
            tone="muted"
            value={filters.productId}
            options={productOptions}
            onChange={(v) => onChange('productId', v)}
          />
        </FormField>
      </div>

      <Button type="submit" className="h-11 w-full">
        <Search size={18} aria-hidden="true" />
        {T.submit}
      </Button>
    </form>
  )
}
