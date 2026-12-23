import { formatNumber, toDateKey } from '@oms/shared/lib/format'
import { calcOrderTotal, countOrderBoxes } from '@oms/shared/lib/orders'
import type { Order } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import { ORDER_SLIP_TEXT as T, SLIP_COMPANY, toOrderSlipRows } from '@/lib/orderSlip'

export interface OrderSlipProps {
  order: Order
  /** Хайрцаг дахь ширхэгийг авах каталог */
  products: Product[]
  className?: string
}

const cellClasses = 'border border-black px-1.5 py-1'
const numberCellClasses = `${cellClasses} text-right whitespace-nowrap`

const formatOptional = (value?: number) => (value === undefined ? '' : formatNumber(value))

/** Зарлагын падааны маягт. Dialog доторх preview болон хэвлэлд ижил харагдана. */
export function OrderSlip({ order, products, className = '' }: OrderSlipProps) {
  const { code, createdAt, customer, items } = order

  return (
    <article className={`bg-white font-sans text-[13px] leading-5 text-black tabular-nums ${className}`}>
      <h3 className="text-center text-base font-semibold underline underline-offset-4">
        {T.title} {T.numberSign} {code}
      </h3>

      <div className="mt-4 mb-2 flex items-end justify-between gap-6">
        <div>
          <p className="font-semibold">{SLIP_COMPANY.name}</p>
          <p>{T.companyLabel}</p>
          <p>{toDateKey(createdAt).replaceAll('-', '.')}</p>
        </div>
        <div>
          <p className="font-semibold">{customer.market}</p>
          <p>
            {T.customerLabel}: {customer.contactName}
          </p>
          <p>
            {T.stallLabel} {customer.stall}
          </p>
        </div>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left">
            <th className={cellClasses}>{T.numberSign}</th>
            <th className={cellClasses}>{T.name}</th>
            <th className={cellClasses}>{T.boxes}</th>
            <th className={cellClasses}>{T.unitsPerBox}</th>
            <th className={cellClasses}>{T.units}</th>
            <th className={cellClasses}>{T.unitPrice}</th>
            <th className={cellClasses}>{T.amount}</th>
          </tr>
        </thead>
        <tbody>
          {toOrderSlipRows(items, products).map((row, index) => (
            <tr key={row.productId} className="break-inside-avoid">
              <td className={numberCellClasses}>{index + 1}</td>
              <td className={cellClasses}>{row.name}</td>
              <td className={numberCellClasses}>{formatNumber(row.boxes)}</td>
              <td className={numberCellClasses}>{formatOptional(row.unitsPerBox)}</td>
              <td className={numberCellClasses}>{formatOptional(row.units)}</td>
              <td className={numberCellClasses}>{formatOptional(row.unitPrice)}</td>
              <td className={numberCellClasses}>{formatNumber(row.amount)}</td>
            </tr>
          ))}
          <tr className="break-inside-avoid font-semibold">
            <td colSpan={2} />
            <td className={numberCellClasses}>{formatNumber(countOrderBoxes(items))}</td>
            <td colSpan={3} />
            <td className={numberCellClasses}>{formatNumber(calcOrderTotal(items))}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-4 flex break-inside-avoid justify-between gap-6">
        <div className="flex flex-col gap-3">
          <p>
            {T.totalBoxes}: {formatNumber(countOrderBoxes(items))}
          </p>
          <p>
            {T.account}: {SLIP_COMPANY.account}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {[T.handedBy, T.receivedBy].map((label) => (
            <p key={label} className="flex items-end justify-between gap-3">
              {label}
              <span className="w-40 border-b border-dotted border-black" />
            </p>
          ))}
        </div>
      </div>
    </article>
  )
}
