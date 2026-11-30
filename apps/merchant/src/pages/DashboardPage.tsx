import {
    commonNotificationGetNotificationsOptions,
    commonNotificationGetUnreadNotificationCountOptions,
} from '@bishy/api'
import { formatNumber, KpiGrid, PageHeader } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

const KPI_COUNT = 2

export function DashboardPage() {
    const unread = useQuery(
        commonNotificationGetUnreadNotificationCountOptions()
    )
    const total = useQuery(
        commonNotificationGetNotificationsOptions({ query: { PageSize: 1 } })
    )
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                description={t('merchant.dashboard.description')}
                title={t('merchant.dashboard.title')}
            />
            <KpiGrid
                isError={unread.isError || total.isError}
                items={
                    unread.data !== undefined && total.data
                        ? [
                              {
                                  label: t('merchant.dashboard.kpis.unread'),
                                  value: formatNumber(unread.data),
                              },
                              {
                                  label: t('merchant.dashboard.kpis.total'),
                                  value: formatNumber(total.data.itemCount),
                              },
                          ]
                        : undefined
                }
                placeholders={KPI_COUNT}
            />
        </div>
    )
}
