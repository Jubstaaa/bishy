import {
    commonNotificationGetNotificationsOptions,
    commonNotificationGetUnreadNotificationCountOptions,
} from '@bishy/api'
import {
    BarBreakdownCard,
    DonutBreakdownCard,
    formatNumber,
    KpiGrid,
    PageHeader,
} from '@bishy/dashboard'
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
                columns="grid-cols-2"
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
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <DonutBreakdownCard
                    data={notificationChart(unread.data, total.data?.itemCount)}
                    description={t(
                        'merchant.dashboard.charts.notifications.description'
                    )}
                    format={formatNumber}
                    isError={unread.isError || total.isError}
                    onRetry={() => {
                        void unread.refetch()
                        void total.refetch()
                    }}
                    title={t('merchant.dashboard.charts.notifications.title')}
                />
                <BarBreakdownCard
                    data={[]}
                    description={t(
                        'merchant.dashboard.charts.sales.description'
                    )}
                    format={formatNumber}
                    isError={false}
                    onRetry={() => undefined}
                    title={t('merchant.dashboard.charts.sales.title')}
                />
            </div>
        </div>
    )
}

function notificationChart(
    unread: number | undefined,
    total: number | undefined
) {
    if (unread === undefined || total === undefined) return undefined
    return [
        {
            key: 'unread',
            label: t('merchant.dashboard.charts.notifications.unread'),
            value: unread,
        },
        {
            key: 'read',
            label: t('merchant.dashboard.charts.notifications.read'),
            value: Math.max(total - unread, 0),
        },
    ]
}
