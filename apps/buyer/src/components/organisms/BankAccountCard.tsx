import { formatMNT } from '@oms/shared/lib/format'
import { cardClasses } from '@oms/ui/lib/styles'
import { SummaryRow } from '@oms/ui/molecules/SummaryRow'
import { CopyRow } from '@/components/molecules/CopyRow'
import { BANK_ACCOUNT_TEXT as T } from '@/lib/paymentMessages'
import type { BankAccount } from '@/types/payment'

export interface BankAccountCardProps {
  account: BankAccount
  amount: number
  /** Гүйлгээний утга: админ хэний төлбөр болохыг үүгээр танина. */
  description: string
}

/** Мөнгө шилжүүлэх данс, дүн, гүйлгээний утга. */
export function BankAccountCard({ account, amount, description }: BankAccountCardProps) {
  return (
    <section aria-label={T.title} className={`${cardClasses} flex flex-col gap-3`}>
      <div className="flex flex-col gap-1">
        <h2 className="text-sm font-semibold text-slate-900">{T.title}</h2>
        <p className="text-xs text-slate-500">{T.hint}</p>
      </div>
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-3">
        <SummaryRow label={T.bank} value={account.bankName} />
        <SummaryRow label={T.accountName} value={account.accountName} />
        <CopyRow label={T.accountNumber} value={account.accountNumber} />
        <CopyRow label={T.amount} value={formatMNT(amount)} copyValue={String(amount)} />
        <CopyRow label={T.description} value={description} />
      </div>
    </section>
  )
}
