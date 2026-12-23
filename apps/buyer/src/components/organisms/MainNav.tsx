import { BottomNav } from '@oms/ui/organisms/BottomNav'
import { useCart } from '@/hooks/useCart'
import { cartPath, MAIN_NAV_ITEMS } from '@/lib/navigation'

/** Доод үндсэн цэс. "Сагс" дээр сагсан дахь барааны төрлийн тоо харагдана. */
export function MainNav() {
  const { items } = useCart()
  return (
    <BottomNav items={MAIN_NAV_ITEMS.map((item) => (item.to === cartPath ? { ...item, badge: items.length } : item))} />
  )
}
