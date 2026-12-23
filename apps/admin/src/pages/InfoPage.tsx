import { FileText } from 'lucide-react'
import { EmptyState } from '@/components/molecules/EmptyState'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useBackPath } from '@/hooks/useBackPath'
import { INFO_PENDING } from '@/lib/infoContent'
import { cardClasses } from '@/lib/styles'
import type { InfoPageContent } from '@/types/info'

export interface InfoPageProps {
  content: InfoPageContent
}

/** Бодлого, нөхцөл, тусламжийн нийтлэг хуудас. */
export default function InfoPage({ content }: InfoPageProps) {
  const backTo = useBackPath()

  return (
    <MainLayout header={<PageHeader title={content.title} backTo={backTo} />} bottomNav={null}>
      {content.sections.length === 0 ? (
        <EmptyState icon={FileText} title={INFO_PENDING.title} description={INFO_PENDING.description} />
      ) : (
        content.sections.map(({ title, body }) => (
          <section key={title} className={`${cardClasses} flex flex-col gap-2`}>
            <h2 className="text-base font-bold text-slate-900">{title}</h2>
            <p className="text-sm whitespace-pre-line text-slate-600">{body}</p>
          </section>
        ))
      )}
    </MainLayout>
  )
}
