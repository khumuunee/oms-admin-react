import { BottomNav } from '@oms/ui/organisms/BottomNav'
import { MainLayout as BaseMainLayout, type MainLayoutProps as BaseMainLayoutProps } from '@oms/ui/templates/MainLayout'
import { MAIN_NAV_ITEMS } from '@/lib/navigation'

export type MainLayoutProps = Omit<BaseMainLayoutProps, 'bottomNav'> & Partial<Pick<BaseMainLayoutProps, 'bottomNav'>>

/** `@oms/ui`-ийн хүрээ + энэ аппын доод цэс. `bottomNav={null}` бол цэс нуугдана. */
export function MainLayout({ bottomNav = <BottomNav items={MAIN_NAV_ITEMS} />, ...props }: MainLayoutProps) {
  return <BaseMainLayout bottomNav={bottomNav} {...props} />
}
