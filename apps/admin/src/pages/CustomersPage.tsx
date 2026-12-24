import { useMemo } from 'react'
import { UserPlus } from 'lucide-react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import type { Option } from '@oms/shared/types/common'
import type { CustomerRequest } from '@oms/shared/types/customerRequest'
import { iconButtonClasses } from '@oms/ui/lib/styles'
import { SegmentedControl } from '@oms/ui/molecules/SegmentedControl'
import { StatusMessage } from '@oms/ui/molecules/StatusMessage'
import { CustomerFilters } from '@/components/organisms/CustomerFilters'
import { CustomerList } from '@/components/organisms/CustomerList'
import { CustomerRequestFilters } from '@/components/organisms/CustomerRequestFilters'
import { CustomerRequestsPanel } from '@/components/organisms/CustomerRequestsPanel'
import { PageHeader } from '@/components/organisms/PageHeader'
import { MainLayout } from '@/components/templates/MainLayout'
import { useCustomerFilters } from '@/hooks/useCustomerFilters'
import { useCustomerRequestFilters } from '@/hooks/useCustomerRequestFilters'
import { useCustomerRequests } from '@/hooks/useCustomerRequests'
import { useCustomers } from '@/hooks/useCustomers'
import {
  CUSTOMER_PAGE_TEXT as T,
  EMPTY_CUSTOMERS,
  EMPTY_FILTERED_CUSTOMERS,
  EMPTY_FILTERED_REQUESTS,
  EMPTY_REQUESTS,
} from '@/lib/customerMessages'
import { countPendingByPhone, REQUEST_STATUS_OPTIONS, REQUEST_TYPE_OPTIONS } from '@/lib/customerRequests'
import { customerCreatePath, customerDetailPath, CUSTOMERS_TAB_PARAM } from '@/lib/customers'
import { toMarketOptions } from '@/lib/shipments'
import type { CustomersLocationState, CustomersTab } from '@/types/customer'

/** Тогтмол лавлагаа: ачаалж байхад `useMemo` дахин тооцохгүй. */
const NO_REQUESTS: CustomerRequest[] = []

export default function CustomersPage() {
  const requestsQuery = useCustomerRequests()
  const customersQuery = useCustomers()
  const requests = requestsQuery.data ?? NO_REQUESTS
  const { data: customers = [] } = customersQuery
  const requestFilters = useCustomerRequestFilters(requests)
  const customerFilters = useCustomerFilters(customers)
  const marketOptions = useMemo(() => toMarketOptions(customers.filter((c) => c.market)), [customers])

  const navigate = useNavigate()
  const { state, search } = useLocation()
  const highlightId = (state as CustomersLocationState | null)?.highlightId
  const [searchParams, setSearchParams] = useSearchParams()
  const tab: CustomersTab = searchParams.get(CUSTOMERS_TAB_PARAM) === 'list' ? 'list' : 'requests'

  const pendingCounts = useMemo(() => countPendingByPhone(requests), [requests])
  const newCount = requests.filter((r) => r.status === 'new').length
  const tabOptions: Option<CustomersTab>[] = [
    { value: 'requests', label: newCount > 0 ? `${T.requestsTab} (${newCount})` : T.requestsTab },
    { value: 'list', label: T.listTab },
  ]

  const changeTab = (next: CustomersTab) =>
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev)
        if (next === 'list') params.set(CUSTOMERS_TAB_PARAM, next)
        else params.delete(CUSTOMERS_TAB_PARAM)
        return params
      },
      { replace: true },
    )

  return (
    <MainLayout
      header={
        <PageHeader
          title={T.title}
          badge={
            tab === 'list'
              ? `${customerFilters.filtered.length} ${T.customerCountSuffix}`
              : `${requestFilters.filtered.length} ${T.requestCountSuffix}`
          }
          action={
            tab === 'list' && (
              <Link
                to={customerCreatePath}
                aria-label={T.createLabel}
                title={T.createLabel}
                className={iconButtonClasses('primary', 'lg')}
              >
                <UserPlus size={22} aria-hidden="true" />
              </Link>
            )
          }
        />
      }
    >
      <SegmentedControl value={tab} options={tabOptions} onChange={changeTab} label={T.tabsLabel} />

      {tab === 'requests' ? (
        <>
          <CustomerRequestFilters
            filters={requestFilters.filters}
            onChange={requestFilters.updateFilter}
            typeOptions={REQUEST_TYPE_OPTIONS}
            statusOptions={REQUEST_STATUS_OPTIONS}
          />
          {requestsQuery.isPending ? (
            <StatusMessage>{T.loading}</StatusMessage>
          ) : requestsQuery.isError ? (
            <StatusMessage tone="error">{T.requestsLoadError}</StatusMessage>
          ) : (
            <CustomerRequestsPanel
              requests={requestFilters.filtered}
              pendingCounts={pendingCounts}
              emptyContent={requests.length === 0 ? EMPTY_REQUESTS : EMPTY_FILTERED_REQUESTS}
            />
          )}
        </>
      ) : (
        <>
          <CustomerFilters
            filters={customerFilters.filters}
            onChange={customerFilters.updateFilter}
            marketOptions={marketOptions}
          />
          {customersQuery.isPending ? (
            <StatusMessage>{T.loading}</StatusMessage>
          ) : customersQuery.isError ? (
            <StatusMessage tone="error">{T.customersLoadError}</StatusMessage>
          ) : (
            <CustomerList
              customers={customerFilters.filtered}
              getEditPath={(c) => customerDetailPath(c.id)}
              emptyContent={customers.length === 0 ? EMPTY_CUSTOMERS : EMPTY_FILTERED_CUSTOMERS}
              highlightId={highlightId}
              // state-ийг цэвэрлэнэ (табыг URL-д үлдээнэ): refresh / буцах үед дахин тодрохгүй
              onHighlightEnd={() => navigate({ search }, { replace: true, state: null, preventScrollReset: true })}
            />
          )}
        </>
      )}
    </MainLayout>
  )
}
