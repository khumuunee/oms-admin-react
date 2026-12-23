import { calcUnitPrice } from '@oms/shared/lib/products'
import type { OrderItem } from '@oms/shared/types/order'
import type { Product } from '@oms/shared/types/product'
import type { OrderSlipRow, SlipCompany } from '@/types/orderSlip'

// TODO(BE): түр утга — байгууллагын бодит нэр, дансаар солино.
export const SLIP_COMPANY: SlipCompany = {
  name: 'Манай компани ХХК',
  account: 'Банк 0000000000',
}

export const ORDER_SLIP_TEXT = {
  printLabel: 'Падаан хэвлэх',
  title: 'Зарлагын падаан',
  numberSign: '№',
  companyLabel: 'Байгууллагын нэр',
  customerLabel: 'Худалдан авагчийн нэр',
  stallLabel: 'Павилон №',
  name: 'Барааны нэр',
  boxes: 'Хайрцаг тоо',
  unitsPerBox: 'Ширхэг',
  units: 'Нийт тоо',
  unitPrice: 'Нэгж үнэ',
  amount: 'Нийт үнэ',
  totalBoxes: 'Хайрцагны нийт тоо',
  account: 'Данс',
  handedBy: 'Хүлээлгэн өгсөн',
  receivedBy: 'Хүлээн авсан',
  print: 'Хэвлэх',
  close: 'Хаах',
  loading: 'Ачаалж байна...',
  loadError: 'Барааны мэдээлэл ачаалахад алдаа гарлаа.',
} as const

export function toOrderSlipRows(items: OrderItem[], products: Product[]): OrderSlipRow[] {
  return items.map(({ productId, name, boxPrice, quantity }) => {
    const unitsPerBox = products.find((p) => p.id === productId)?.unitsPerBox
    return {
      productId,
      name,
      boxes: quantity,
      amount: boxPrice * quantity,
      ...(unitsPerBox && { unitsPerBox, units: unitsPerBox * quantity, unitPrice: calcUnitPrice(boxPrice, unitsPerBox) }),
    }
  })
}
