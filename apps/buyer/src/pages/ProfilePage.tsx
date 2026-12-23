import { formatPhone } from '@oms/shared/lib/phone'
import { cardClasses } from '@oms/ui/lib/styles'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useSession } from '@/hooks/useAuth'
import { useBackPath } from '@/hooks/useBackPath'
import { PROFILE_TEXT } from '@/lib/authMessages'

export default function ProfilePage() {
  const session = useSession()
  const backTo = useBackPath()

  if (!session) return null

  const rows = [
    { label: PROFILE_TEXT.name, value: session.user.name },
    { label: PROFILE_TEXT.phone, value: formatPhone(session.user.phone) },
    { label: PROFILE_TEXT.market, value: session.user.market },
    { label: PROFILE_TEXT.stall, value: session.user.stall },
  ]

  return (
    <MainLayout header={<PageHeader title={PROFILE_TEXT.title} backTo={backTo} />} bottomNav={null}>
      <dl className={`${cardClasses} flex flex-col gap-4`}>
        {rows.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="text-xs font-medium text-slate-500">{label}</dt>
            <dd className="text-sm font-semibold break-words text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
    </MainLayout>
  )
}
