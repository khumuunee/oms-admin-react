import { PageHeader as BasePageHeader, type PageHeaderProps as BasePageHeaderProps } from '@oms/ui/organisms/PageHeader'
import { UserMenu } from '@/components/organisms/UserMenu'

export type PageHeaderProps = Omit<BasePageHeaderProps, 'userMenu'>

/** `@oms/ui`-ийн толгой + энэ аппын хэрэглэгчийн цэс. */
export function PageHeader(props: PageHeaderProps) {
  return <BasePageHeader {...props} userMenu={<UserMenu />} />
}
